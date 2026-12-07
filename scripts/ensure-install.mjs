import { existsSync } from "node:fs";
import { execSync } from "node:child_process";
import { resolve } from "node:path";

const nextBin = resolve(process.cwd(), "node_modules", "next", "package.json");

if (!existsSync(nextBin)) {
  console.log("node_modules not found; running npm install");
  execSync("npm install", { stdio: "inherit" });
}
