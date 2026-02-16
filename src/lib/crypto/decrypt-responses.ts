/**
 * Client-side response decryption using Web Crypto API.
 * Used in the dashboard to decrypt responses in the browser.
 */

function base64ToBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

/**
 * Convert PEM-formatted private key to ArrayBuffer.
 */
function pemToBuffer(pem: string): ArrayBuffer {
  const base64 = pem
    .replace("-----BEGIN PRIVATE KEY-----", "")
    .replace("-----END PRIVATE KEY-----", "")
    .replace(/\s/g, "");
  return base64ToBuffer(base64);
}

/**
 * Decrypt a single response using the form's RSA private key.
 *
 * 1. Import RSA private key from PEM
 * 2. Decrypt the AES key using RSA-OAEP
 * 3. Import AES key
 * 4. Decrypt the data using AES-256-GCM
 */
export async function decryptSingleResponse(
  encryptedData: string,
  iv: string,
  encryptedKey: string,
  privateKeyPem: string
): Promise<Record<string, unknown>> {
  // Import RSA private key
  const privateKeyBuffer = pemToBuffer(privateKeyPem);
  const rsaKey = await crypto.subtle.importKey(
    "pkcs8",
    privateKeyBuffer,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["decrypt"]
  );

  // Decrypt AES key with RSA
  const encKeyBuffer = base64ToBuffer(encryptedKey);
  const rawAesKey = await crypto.subtle.decrypt(
    { name: "RSA-OAEP" },
    rsaKey,
    encKeyBuffer
  );

  // Import AES key
  const aesKey = await crypto.subtle.importKey(
    "raw",
    rawAesKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"]
  );

  // Decrypt data with AES-256-GCM
  const ivBuffer = base64ToBuffer(iv);
  const dataBuffer = base64ToBuffer(encryptedData);

  const decryptedBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: ivBuffer },
    aesKey,
    dataBuffer
  );

  const plaintext = new TextDecoder().decode(decryptedBuffer);
  return JSON.parse(plaintext);
}
