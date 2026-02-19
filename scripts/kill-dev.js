#!/usr/bin/env node
/**
 * Clears the Next.js dev lock and frees port 3000 so npm run dev can run.
 * Run: npm run dev:kill (then npm run dev) or npm run dev:restart
 */
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const lockPath = path.join(process.cwd(), ".next", "dev", "lock");

// Remove dev lock so a new dev server can start
try {
  if (fs.existsSync(lockPath)) {
    fs.unlinkSync(lockPath);
    console.log("Removed .next/dev/lock");
  }
} catch (e) {
  // ignore
}

// Kill any process listening on port 3000 (macOS/Linux)
try {
  execSync("lsof -ti:3000 | xargs kill -9", { stdio: "ignore" });
  console.log("Freed port 3000");
} catch (e) {
  // No process on 3000 or already gone
}

console.log("Done. Run: npm run dev");
