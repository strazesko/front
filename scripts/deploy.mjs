#!/usr/bin/env node
/**
 * Automated test deploy to Firebase Hosting.
 *
 * Pipeline:
 *   1. Type-check (tsc --noEmit)
 *   2. Production build (vite build → dist/)
 *   3. Selectively copy referenced /institut/ legacy assets into dist/
 *   4. firebase deploy (or hosting:channel:deploy preview if --preview)
 *
 * Usage:
 *   npm run deploy              → production deploy to default Firebase site
 *   npm run deploy:preview      → preview channel "preview" with auto-expiring URL
 *   npm run deploy -- --channel=feature-x  → custom preview channel
 *
 * Required tooling on host:
 *   - Node 18+, npm
 *   - Firebase CLI (auto-invoked via `npx firebase-tools`; first run will download it)
 *   - Authenticated Firebase user: run `npx firebase-tools login` once
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function parseArgs(argv) {
  const args = { preview: false, channel: null };
  for (const a of argv.slice(2)) {
    if (a === "--preview") args.preview = true;
    else if (a.startsWith("--channel=")) {
      args.preview = true;
      args.channel = a.split("=", 2)[1];
    }
  }
  if (args.preview && !args.channel) args.channel = "preview";
  return args;
}

function run(label, cmd, cmdArgs) {
  console.log(`\n==> ${label}`);
  console.log(`    ${cmd} ${cmdArgs.join(" ")}`);
  const result = spawnSync(cmd, cmdArgs, {
    cwd: ROOT,
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.status !== 0) {
    console.error(`\n[deploy] FAILED at step "${label}" (exit ${result.status})`);
    process.exit(result.status ?? 1);
  }
}

function ensureFirebaseProject() {
  const rcPath = path.join(ROOT, ".firebaserc");
  if (!existsSync(rcPath)) {
    console.error("[deploy] .firebaserc not found. Create it with the Firebase project id.");
    process.exit(1);
  }
}

const args = parseArgs(process.argv);
ensureFirebaseProject();

run("Type check (tsc --noEmit)", "npm", ["run", "lint"]);
run("Production build (vite)", "npm", ["run", "build"]);
run("Copy legacy assets selectively", "node", ["scripts/copy-legacy-assets.mjs"]);

if (!existsSync(path.join(ROOT, "dist", "index.html"))) {
  console.error("[deploy] dist/index.html missing — build did not produce expected output.");
  process.exit(1);
}

if (args.preview) {
  run(
    `Firebase deploy → preview channel "${args.channel}"`,
    "npx",
    ["firebase-tools", "hosting:channel:deploy", args.channel, "--expires", "7d"]
  );
} else {
  run("Firebase deploy → production", "npx", ["firebase-tools", "deploy", "--only", "hosting"]);
}

console.log("\n[deploy] Done.");
