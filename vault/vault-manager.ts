/**
 * VaultForm — Secret Vault Manager
 *
 * CLI tool for managing encrypted secrets.
 * Secrets are stored in secrets.enc as an AES-256-GCM encrypted JSON blob.
 *
 * Usage:
 *   npx tsx vault/vault-manager.ts set <key> <value>
 *   npx tsx vault/vault-manager.ts get <key>
 *   npx tsx vault/vault-manager.ts list
 *   npx tsx vault/vault-manager.ts delete <key>
 */

import fs from "fs";
import path from "path";
import readline from "readline";
import { encryptWithPassword, decryptWithPassword, type EncryptedPayload } from "./crypto-utils";

const SECRETS_FILE = path.join(__dirname, "secrets.enc");

function getPassword(): Promise<string> {
  const envPassword = process.env.VAULT_MASTER_PASSWORD;
  if (envPassword) return Promise.resolve(envPassword);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question("Vault master password: ", (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

function loadSecrets(password: string): Record<string, string> {
  if (!fs.existsSync(SECRETS_FILE)) {
    return {};
  }

  const raw = fs.readFileSync(SECRETS_FILE, "utf8");
  const payload: EncryptedPayload = JSON.parse(raw);

  try {
    const decrypted = decryptWithPassword(payload, password);
    return JSON.parse(decrypted);
  } catch {
    console.error("Error: Invalid password or corrupted vault.");
    process.exit(1);
  }
}

function saveSecrets(secrets: Record<string, string>, password: string): void {
  const plaintext = JSON.stringify(secrets, null, 2);
  const payload = encryptWithPassword(plaintext, password);
  fs.writeFileSync(SECRETS_FILE, JSON.stringify(payload, null, 2), "utf8");
}

async function main() {
  const [, , command, key, value] = process.argv;

  if (!command || !["set", "get", "list", "delete"].includes(command)) {
    console.log(`
VaultForm Secret Manager
========================
Usage:
  set <key> <value>  — Store a secret
  get <key>          — Retrieve a secret
  list               — List all secret keys
  delete <key>       — Remove a secret
    `);
    return;
  }

  const password = await getPassword();

  if (!password) {
    console.error("Error: Password is required.");
    process.exit(1);
  }

  const secrets = loadSecrets(password);

  switch (command) {
    case "set": {
      if (!key || !value) {
        console.error("Usage: set <key> <value>");
        process.exit(1);
      }
      secrets[key] = value;
      saveSecrets(secrets, password);
      console.log(`Secret "${key}" saved.`);
      break;
    }

    case "get": {
      if (!key) {
        console.error("Usage: get <key>");
        process.exit(1);
      }
      if (key in secrets) {
        console.log(secrets[key]);
      } else {
        console.error(`Secret "${key}" not found.`);
        process.exit(1);
      }
      break;
    }

    case "list": {
      const keys = Object.keys(secrets);
      if (keys.length === 0) {
        console.log("Vault is empty.");
      } else {
        console.log("Stored secrets:");
        keys.forEach((k) => console.log(`  - ${k}`));
      }
      break;
    }

    case "delete": {
      if (!key) {
        console.error("Usage: delete <key>");
        process.exit(1);
      }
      if (key in secrets) {
        delete secrets[key];
        saveSecrets(secrets, password);
        console.log(`Secret "${key}" deleted.`);
      } else {
        console.error(`Secret "${key}" not found.`);
      }
      break;
    }
  }
}

main();
