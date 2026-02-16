/**
 * VaultForm — Browser-Side E2E Encryption Module
 *
 * Uses Web Crypto API for zero-knowledge encryption.
 * The server NEVER sees plaintext form response data.
 *
 * Flow:
 * 1. Form creator generates RSA key pair on account creation
 * 2. Public key is stored with the form (used to encrypt responses)
 * 3. Private key is encrypted with user's master key and stored
 * 4. Respondent encrypts their response with a random AES key
 * 5. AES key is encrypted with form's RSA public key
 * 6. Both encrypted data + encrypted AES key are sent to server
 * 7. Form owner decrypts AES key with RSA private key, then decrypts data
 */

// Convert ArrayBuffer to Base64 string
function bufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

// Convert Base64 string to ArrayBuffer
function base64ToBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Generate an RSA-OAEP key pair for asymmetric encryption.
 * Returns exportable public/private keys as base64 PEM-like strings.
 */
export async function generateKeyPair(): Promise<{
  publicKey: string;
  privateKey: string;
}> {
  const keyPair = await crypto.subtle.generateKey(
    {
      name: "RSA-OAEP",
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
      hash: "SHA-256",
    },
    true, // extractable
    ["encrypt", "decrypt"]
  );

  const publicKeyBuffer = await crypto.subtle.exportKey("spki", keyPair.publicKey);
  const privateKeyBuffer = await crypto.subtle.exportKey("pkcs8", keyPair.privateKey);

  return {
    publicKey: bufferToBase64(publicKeyBuffer),
    privateKey: bufferToBase64(privateKeyBuffer),
  };
}

/**
 * Import an RSA public key from base64 string.
 */
async function importPublicKey(base64Key: string): Promise<CryptoKey> {
  const keyBuffer = base64ToBuffer(base64Key);
  return crypto.subtle.importKey(
    "spki",
    keyBuffer,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["encrypt"]
  );
}

/**
 * Import an RSA private key from base64 string.
 */
async function importPrivateKey(base64Key: string): Promise<CryptoKey> {
  const keyBuffer = base64ToBuffer(base64Key);
  return crypto.subtle.importKey(
    "pkcs8",
    keyBuffer,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["decrypt"]
  );
}

export interface EncryptedResponse {
  /** AES-256-GCM encrypted data (base64) */
  encryptedData: string;
  /** AES initialization vector (base64) */
  iv: string;
  /** AES key encrypted with RSA public key (base64) */
  encryptedKey: string;
}

/**
 * Encrypt form response data for submission.
 *
 * 1. Generate random AES-256-GCM key
 * 2. Encrypt the response JSON with AES key
 * 3. Encrypt the AES key with form's RSA public key
 * 4. Return encrypted data + encrypted key + IV
 */
export async function encryptResponse(
  data: Record<string, unknown>,
  publicKeyBase64: string
): Promise<EncryptedResponse> {
  // Generate random AES-256-GCM key
  const aesKey = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt"]
  );

  // Generate random IV
  const iv = crypto.getRandomValues(new Uint8Array(12));

  // Encrypt data with AES
  const plaintext = new TextEncoder().encode(JSON.stringify(data));
  const encryptedBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    aesKey,
    plaintext
  );

  // Export and encrypt AES key with RSA public key
  const rawAesKey = await crypto.subtle.exportKey("raw", aesKey);
  const rsaPublicKey = await importPublicKey(publicKeyBase64);
  const encryptedAesKey = await crypto.subtle.encrypt(
    { name: "RSA-OAEP" },
    rsaPublicKey,
    rawAesKey
  );

  return {
    encryptedData: bufferToBase64(encryptedBuffer),
    iv: bufferToBase64(iv.buffer),
    encryptedKey: bufferToBase64(encryptedAesKey),
  };
}

/**
 * Decrypt form response data (form owner only).
 *
 * 1. Decrypt AES key with RSA private key
 * 2. Decrypt the data with AES key
 * 3. Parse and return the original JSON
 */
export async function decryptResponse(
  encrypted: EncryptedResponse,
  privateKeyBase64: string
): Promise<Record<string, unknown>> {
  // Decrypt AES key with RSA private key
  const rsaPrivateKey = await importPrivateKey(privateKeyBase64);
  const rawAesKey = await crypto.subtle.decrypt(
    { name: "RSA-OAEP" },
    rsaPrivateKey,
    base64ToBuffer(encrypted.encryptedKey)
  );

  // Import AES key
  const aesKey = await crypto.subtle.importKey(
    "raw",
    rawAesKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );

  // Decrypt data with AES
  const decryptedBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: base64ToBuffer(encrypted.iv) },
    aesKey,
    base64ToBuffer(encrypted.encryptedData)
  );

  const plaintext = new TextDecoder().decode(decryptedBuffer);
  return JSON.parse(plaintext);
}

/**
 * Encrypt a private key with a master key (for storage).
 * Uses AES-256-GCM.
 */
export async function encryptPrivateKey(
  privateKeyBase64: string,
  masterKeyBase64: string
): Promise<{ encrypted: string; iv: string }> {
  const masterKeyBuffer = base64ToBuffer(masterKeyBase64);
  const masterKey = await crypto.subtle.importKey(
    "raw",
    masterKeyBuffer,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"]
  );

  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = new TextEncoder().encode(privateKeyBase64);
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    masterKey,
    plaintext
  );

  return {
    encrypted: bufferToBase64(encrypted),
    iv: bufferToBase64(iv.buffer),
  };
}

/**
 * Decrypt a private key with a master key (from storage).
 */
export async function decryptPrivateKey(
  encryptedBase64: string,
  ivBase64: string,
  masterKeyBase64: string
): Promise<string> {
  const masterKeyBuffer = base64ToBuffer(masterKeyBase64);
  const masterKey = await crypto.subtle.importKey(
    "raw",
    masterKeyBuffer,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );

  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: base64ToBuffer(ivBase64) },
    masterKey,
    base64ToBuffer(encryptedBase64)
  );

  return new TextDecoder().decode(decrypted);
}
