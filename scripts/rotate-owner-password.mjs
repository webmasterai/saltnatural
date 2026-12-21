#!/usr/bin/env node
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import readline from "node:readline";

const DATA_DIR = process.env.CMS_DATA_DIR || path.join(process.cwd(), "data");
const USERS_PATH = path.join(DATA_DIR, "users.json");

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function promptHidden(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    });
    const origWrite = rl._writeToOutput;
    rl._writeToOutput = function (str) {
      if (str.includes(question)) {
        origWrite.call(rl, question);
      }
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

async function main() {
  const raw = await fs.readFile(USERS_PATH, "utf8");
  const users = JSON.parse(raw);
  if (!Array.isArray(users) || users.length === 0) {
    console.error("No CMS users found in", USERS_PATH);
    process.exit(1);
  }

  const owner = users.find((u) => u.role === "Owner");
  if (!owner) {
    console.error("No Owner account found in", USERS_PATH);
    process.exit(1);
  }

  console.log(`Rotating password for Owner: ${owner.email}`);
  const p1 = await promptHidden("Enter new Owner password (min 8 chars): ");
  if (!p1 || p1.length < 8) {
    console.error("Password must be at least 8 characters.");
    process.exit(1);
  }
  const p2 = await promptHidden("Confirm new Owner password: ");
  if (p1 !== p2) {
    console.error("Passwords do not match.");
    process.exit(1);
  }

  owner.passwordHash = hashPassword(p1);
  owner.tokenVersion = (owner.tokenVersion ?? 1) + 1;

  await fs.writeFile(USERS_PATH, JSON.stringify(users, null, 2), "utf8");
  console.log("Owner password rotated and all previous sessions invalidated.");
}

main().catch((err) => {
  console.error("Failed to rotate Owner password:", err.message);
  process.exit(1);
});
