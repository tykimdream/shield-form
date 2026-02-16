/**
 * VaultForm — Server-Side Cryptographic Utilities
 *
 * AES-256-GCM authenticated encryption with PBKDF2 key derivation.
 * Used for the Vault secret management system (server-side only).
 */

import crypto from "crypto";

const ALGORITHM = "aes-256-gcm";
const IV_LENGTH = 12; // 96-bit IV for GCM
const TAG_LENGTH = 16; // 128-bit auth tag
const SALT_LENGTH = 32;
const KEY_LENGTH = 32; // 256-bit key
const PBKDF2_ITERATIONS = 100_000;
const PBKDF2_DIGEST = "sha256";

export interface EncryptedPayload {
  /** Base64-encoded ciphertext */
  ciphertext: string;
  /** Base64-encoded initialization vector */
  iv: string;
  /** Base64-encoded authentication tag */
  tag: string;
  /** Base64-encoded PBKDF2 salt (only present if password-derived) */
  salt?: string;
}

/**
 * Derive a 256-bit encryption key from a password using PBKDF2.
 */
export function deriveKey(password: string, salt: Buffer): Buffer {
  return crypto.pbkdf2Sync(
    password,
    salt,
    PBKDF2_ITERATIONS,
    KEY_LENGTH,
    PBKDF2_DIGEST
  );
}

/**
 * Encrypt plaintext using AES-256-GCM with a raw key.
 */
export function encryptWithKey(
  plaintext: string,
  key: Buffer
): EncryptedPayload {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv, {
    authTagLength: TAG_LENGTH,
  });

  const encrypted = Buffer.concat([
    cipher.update(plaintext, "utf8"),
    cipher.final(),
  ]);

  return {
    ciphertext: encrypted.toString("base64"),
    iv: iv.toString("base64"),
    tag: cipher.getAuthTag().toString("base64"),
  };
}

/**
 * Decrypt ciphertext using AES-256-GCM with a raw key.
 */
export function decryptWithKey(
  payload: EncryptedPayload,
  key: Buffer
): string {
  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    key,
    Buffer.from(payload.iv, "base64"),
    { authTagLength: TAG_LENGTH }
  );

  decipher.setAuthTag(Buffer.from(payload.tag, "base64"));

  const decrypted = Buffer.concat([
    decipher.update(Buffer.from(payload.ciphertext, "base64")),
    decipher.final(),
  ]);

  return decrypted.toString("utf8");
}

/**
 * Encrypt plaintext with a password (PBKDF2 + AES-256-GCM).
 * Generates a random salt for key derivation.
 */
export function encryptWithPassword(
  plaintext: string,
  password: string
): EncryptedPayload {
  const salt = crypto.randomBytes(SALT_LENGTH);
  const key = deriveKey(password, salt);
  const payload = encryptWithKey(plaintext, key);
  return { ...payload, salt: salt.toString("base64") };
}

/**
 * Decrypt ciphertext with a password (PBKDF2 + AES-256-GCM).
 */
export function decryptWithPassword(
  payload: EncryptedPayload,
  password: string
): string {
  if (!payload.salt) {
    throw new Error("Missing salt in encrypted payload");
  }
  const salt = Buffer.from(payload.salt, "base64");
  const key = deriveKey(password, salt);
  return decryptWithKey(payload, key);
}

/**
 * Generate a cryptographically secure random key.
 */
export function generateRandomKey(): Buffer {
  return crypto.randomBytes(KEY_LENGTH);
}

/**
 * Hash a value with SHA-256 (for non-reversible fingerprints).
 */
export function sha256(data: string): string {
  return crypto.createHash("sha256").update(data).digest("hex");
}
