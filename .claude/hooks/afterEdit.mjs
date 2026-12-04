#!/usr/bin/env node
/** Hook PostToolUse: refresca el progreso del plan y pasa ESLint al archivo editado. */
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const payload = JSON.parse(readFileSync(0, "utf8") || "{}");
const filePath = payload.tool_input?.file_path;
if (!filePath) process.exit(0);

const file = relative(root, filePath);

if (file.startsWith("docs/plan/phases/")) {
  spawnSync("node", [join(root, "scripts/planProgress.mjs"), "--quiet"], { stdio: "ignore" });
}

const eslint = join(root, "node_modules/.bin/eslint");
if (/^src\/.*\.tsx?$/.test(file) && existsSync(filePath) && existsSync(eslint)) {
  const result = spawnSync(eslint, ["--max-warnings", "0", file], { cwd: root, encoding: "utf8" });
  if (result.status !== 0) {
    process.stderr.write(`ESLint en ${file}:\n${result.stdout}${result.stderr}`);
    process.exit(2);
  }
}
