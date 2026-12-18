import { existsSync } from "node:fs";

const envPath = new URL("./.env", import.meta.url);
if (existsSync(envPath)) {
  process.loadEnvFile(envPath);
}
