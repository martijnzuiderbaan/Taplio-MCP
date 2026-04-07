import path from "node:path";
import dotenv from "dotenv";

dotenv.config();

const root = process.cwd();

export const config = {
  baseUrl: process.env.TAPLIO_BASE_URL ?? "https://app.taplio.com",
  sessionFile: path.resolve(root, process.env.TAPLIO_SESSION_FILE ?? "artifacts/session/taplio-session.json"),
  artifactsDir: path.resolve(root, process.env.TAPLIO_ARTIFACTS_DIR ?? "artifacts"),
  headless: (process.env.TAPLIO_HEADLESS ?? "false") === "true",
  timezone: process.env.TAPLIO_DEFAULT_TIMEZONE ?? "America/New_York",
  dryRun: (process.env.TAPLIO_DRY_RUN ?? "true") === "true",
  confirmRequired: (process.env.TAPLIO_CONFIRM_REQUIRED ?? "true") === "true",
  logLevel: process.env.LOG_LEVEL ?? "info"
};
