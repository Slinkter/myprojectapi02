#!/usr/bin/env node
/**
 * Genera docs/plan/PROGRESS.md a partir de los checklists de docs/plan/phases.
 * Marcas: [ ] pendiente · [x] hecho · [!] bloqueado (no cuenta como hecho).
 *
 * Uso: node scripts/planProgress.mjs [--watch] [--quiet]
 */
import { readdirSync, readFileSync, watch, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PLAN_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "docs", "plan");
const PHASES_DIR = join(PLAN_DIR, "phases");
const PROGRESS_FILE = join(PLAN_DIR, "PROGRESS.md");
const BAR_WIDTH = 20;
const TASK_PATTERN = /^\s*- \[( |x|!)\]/gm;

function readPhase(fileName) {
  const content = readFileSync(join(PHASES_DIR, fileName), "utf8");
  const marks = [...content.matchAll(TASK_PATTERN)].map((match) => match[1]);
  return {
    fileName,
    title: content.match(/^# (.+)$/m)?.[1] ?? fileName,
    total: marks.length,
    done: marks.filter((mark) => mark === "x").length,
    blocked: marks.filter((mark) => mark === "!").length,
  };
}

function formatBar(done, total) {
  const ratio = total === 0 ? 0 : done / total;
  const filled = Math.floor(ratio * BAR_WIDTH);
  const bar = "█".repeat(filled) + "░".repeat(BAR_WIDTH - filled);
  return `${bar} ${String(Math.floor(ratio * 100)).padStart(3)}% (${done}/${total})`;
}

function buildProgress() {
  const phases = readdirSync(PHASES_DIR)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map(readPhase);
  const sum = (key) => phases.reduce((total, phase) => total + phase[key], 0);
  const width = Math.max(...phases.map((phase) => phase.title.length), "TOTAL".length);
  const line = (label, done, total, blocked) =>
    `${label.padEnd(width)}  ${formatBar(done, total)}${blocked ? `  ⚠ ${blocked} bloqueada(s)` : ""}`;

  return [
    ...phases.map((phase) => line(phase.title, phase.done, phase.total, phase.blocked)),
    "",
    line("TOTAL", sum("done"), sum("total"), sum("blocked")),
  ].join("\n");
}

function render({ quiet }) {
  const progress = buildProgress();
  const document = [
    "# Progreso del plan",
    "",
    "> Archivo generado por `scripts/planProgress.mjs`. No editar a mano.",
    "",
    "```text",
    progress,
    "```",
    "",
    "Detalle y bitácora de cada fase: [`phases/`](./phases/).",
    "",
  ].join("\n");
  writeFileSync(PROGRESS_FILE, document);
  if (!quiet) console.log(progress);
}

const args = process.argv.slice(2);
const options = { quiet: args.includes("--quiet") };
render(options);

if (args.includes("--watch")) {
  let timer;
  watch(PHASES_DIR, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      console.clear();
      render(options);
    }, 150);
  });
}
