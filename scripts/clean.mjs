import { rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();

const targets = [
  "node_modules",
  ".next",
  "out",
  "dist",
  ".dist",
  "build",
  ".vercel",
  ".output",
  ".turbo",
  ".cache",
  ".eslintcache",
  "stylelintcache",
  ".parcel-cache",
  ".pnpm-store",
  "coverage",
  ".nyc_output",
  "tmp",
  "var",
  ".tmp",
  ".temp",
  "temp",
  ".test-results",
  "test-results",
  "playwright-report",
  "next-env.d.ts",
];

const fileTargets = [
  "*.tsbuildinfo",
  "npm-debug.log",
  "yarn-debug.log",
  "yarn-error.log",
  "pnpm-debug.log",
];

async function removeGlob(name) {
  if (!name.includes("*")) {
    await rm(resolve(root, name), { recursive: true, force: true });
    return;
  }
  const prefix = name.split("*")[0];
  const suffix = name.split("*")[1] ?? "";
  const { readdir } = await import("node:fs/promises");
  let entries = [];
  try { entries = await readdir(root); } catch { entries = []; }
  for (const entry of entries) {
    if (entry.startsWith(prefix) && entry.endsWith(suffix)) await rm(resolve(root, entry), { recursive: true, force: true });
  }
}

for (const target of targets) {
  if (existsSync(resolve(root, target))) await rm(resolve(root, target), { recursive: true, force: true });
}

for (const target of fileTargets) await removeGlob(target);

const { readdir } = await import("node:fs/promises");
async function removeJunk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "vercel-agent-skills") continue;
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) { await removeJunk(full); continue; }
    if (entry.name === ".DS_Store" || entry.name === "Thumbs.db" || entry.name === "Desktop.ini" || entry.name.endsWith(".log")) await rm(full, { force: true });
  }
}
await removeJunk(root);

console.log("cleaned node_modules, .next, out, dist, build, caches, tmp, var, logs, tsbuildinfo, next-env.d.ts, junk");
