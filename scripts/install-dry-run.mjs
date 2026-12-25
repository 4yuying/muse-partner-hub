#!/usr/bin/env node
/**
 * install-dry-run — Zero-write preview of installing modules from ecosystem-manifest.json.
 * Prints planned clone/backup/copy/merge actions without modifying any files or executing scripts.
 *
 * Usage:
 *   node scripts/install-dry-run.mjs
 *   node scripts/install-dry-run.mjs --module dmae-memory
 */
import fs from "node:fs";
import path from "node:path";

const hubRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const manifestPath = path.join(hubRoot, "ecosystem-manifest.json");
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

const modIdx = process.argv.indexOf("--module");
const filterName = modIdx !== -1 ? process.argv[modIdx + 1] : null;
const selected = filterName
  ? manifest.modules.filter((m) => m.name === filterName)
  : manifest.modules;

if (selected.length === 0) {
  console.error(`Unknown module "${filterName}". Available: ${manifest.modules.map((m) => m.name).join(", ")}`);
  process.exit(1);
}

console.log(`[DRY RUN] Ecosystem manifest v${manifest.version} (autoExecuteScripts=${manifest.autoExecuteScripts})`);
console.log("[DRY RUN] No files will be written, deleted, or executed.\n");

for (const mod of selected) {
  console.log(`=== ${mod.name} (${mod.tag}, ${mod.category}) ===`);
  console.log(`  1. Inspect : git clone --branch ${mod.tag} --depth 1 ${mod.repo}.git`);
  console.log(`  2. Backup  : back up existing SOUL.md, MEMORY.md, and matching ~/workspace/custom-skills/*`);
  if (mod.skills.length) {
    console.log("  3. Skills  :");
    for (const s of mod.skills) {
      const tag = s.required ? "required" : "optional";
      const pack = s.pack ? ` [${s.pack}]` : "";
      console.log(`     - COPY ${s.source} -> ${s.target} (${tag}${pack})`);
    }
  }
  if (mod.templates.length) {
    console.log("  4. Templates:");
    const pickOneTargets = new Map();
    for (const t of mod.templates) {
      if (t.action === "pick-one") {
        if (!pickOneTargets.has(t.target)) pickOneTargets.set(t.target, []);
        pickOneTargets.get(t.target).push(t.source);
      } else {
        console.log(`     - ${t.action.toUpperCase()} ${t.source} -> ${t.target}`);
      }
    }
    for (const [target, sources] of pickOneTargets.entries()) {
      console.log(`     - PICK-ONE (choose exactly ONE, do NOT merge multiple) -> ${target}: ${sources.join(" | ")}`);
    }
  }
  if (mod.scripts.length) {
    console.log("  5. Scripts (NEVER auto-executed):");
    for (const sc of mod.scripts) {
      console.log(`     - SKIP EXEC ${sc}`);
    }
  }
  console.log("");
}
