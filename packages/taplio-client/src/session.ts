import fs from "node:fs/promises";
import path from "node:path";
import { config } from "./config.js";

export async function sessionExists(): Promise<boolean> {
  try {
    await fs.access(config.sessionFile);
    return true;
  } catch {
    return false;
  }
}

export async function ensureSessionDir(): Promise<void> {
  await fs.mkdir(path.dirname(config.sessionFile), { recursive: true });
}
