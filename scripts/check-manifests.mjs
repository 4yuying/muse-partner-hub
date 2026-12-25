#!/usr/bin/env node
/**
 * check-manifests — Verifies consistency between ecosystem-manifest.json,
 * each sibling repo's install-manifest.json, and actual files on disk.
 */
import fs from "node:fs";
import path from "node:path";

const hubRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ecoRoot = path.resolve(hubRoot, "..");
const ecoPath = path.join(hubRoot, "ecosystem-manifest.json");
const eco = JSON.parse(fs.readFileSync(ecoPath, "utf8"));

const errors = [];
const fail = (msg) => errors.push(msg);

if (eco.autoExecuteScripts !== false) {
  fail("ecosystem-manifest.json: autoExecuteScripts must be false.");
}

// Check hub's own install-manifest.json
const hubManifestPath = path.join(hubRoot, "install-manifest.json");
const hubManifest = JSON.parse(fs.readFileSync(hubManifestPath, "utf8"));
if (hubManifest.version !== eco.version) {
  fail(`muse-partner-hub: install-manifest version "${hubManifest.version}" !== ecosystem version "${eco.version}".`);
}
if (hubManifest.autoExecuteScripts !== false) {
  fail("muse-partner-hub: install-manifest autoExecuteScripts must be false.");
}
for (const sc of hubManifest.scripts || []) {
  if (!fs.existsSync(path.join(hubRoot, sc.path))) {
    fail(`muse-partner-hub: listed script missing on disk: ${sc.path}`);
  }
}

for (const mod of eco.modules) {
  const modDir = path.join(ecoRoot, mod.name);
  if (!fs.existsSync(modDir)) {
    fail(`${mod.name}: sibling repo directory not found at ${modDir}`);
    continue;
  }

  const mPath = path.join(modDir, "install-manifest.json");
  if (!fs.existsSync(mPath)) {
    fail(`${mod.name}: missing install-manifest.json`);
    continue;
  }
  const modManifest = JSON.parse(fs.readFileSync(mPath, "utf8"));

  if (modManifest.module !== mod.name) {
    fail(`${mod.name}: install-manifest module "${modManifest.module}" !== "${mod.name}"`);
  }
  if (modManifest.version !== eco.version || `v${modManifest.version}` !== mod.tag) {
    fail(`${mod.name}: version mismatch (install-manifest=${modManifest.version}, ecosystem=${eco.version}, tag=${mod.tag})`);
  }
  if (modManifest.autoExecuteScripts !== false) {
    fail(`${mod.name}: install-manifest autoExecuteScripts must be false`);
  }

  // Skills consistency (ecosystem vs module manifest vs disk)
  const ecoSkills = new Set(mod.skills.map((s) => s.source));
  const modSkills = new Set((modManifest.skills || []).map((s) => s.source));
  for (const s of ecoSkills) {
    if (!modSkills.has(s)) fail(`${mod.name}: skill "${s}" in ecosystem-manifest missing from install-manifest`);
    if (!fs.existsSync(path.join(modDir, s))) fail(`${mod.name}: skill "${s}" missing on disk`);
  }
  for (const s of modSkills) {
    if (!ecoSkills.has(s)) fail(`${mod.name}: skill "${s}" in install-manifest missing from ecosystem-manifest`);
  }

  // Scripts consistency (ecosystem vs module manifest vs disk)
  const ecoScripts = new Set(mod.scripts || []);
  const modScripts = new Set((modManifest.scripts || []).map((s) => s.path));
  for (const s of ecoScripts) {
    if (!modScripts.has(s)) fail(`${mod.name}: script "${s}" in ecosystem-manifest missing from install-manifest`);
    if (!fs.existsSync(path.join(modDir, s))) fail(`${mod.name}: script "${s}" missing on disk`);
  }
  for (const s of modScripts) {
    if (!ecoScripts.has(s)) fail(`${mod.name}: script "${s}" in install-manifest missing from ecosystem-manifest`);
  }

  // Templates existence check (skip range patterns like " .. " and descriptive text)
  for (const t of mod.templates || []) {
    if (t.source.includes(" .. ") || t.source.includes(" output")) continue;
    if (!fs.existsSync(path.join(modDir, t.source))) {
      fail(`${mod.name}: template "${t.source}" missing on disk`);
    }
  }
}

if (errors.length > 0) {
  console.error("Manifest consistency check FAILED:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`PASS: All ${eco.modules.length} module manifests + hub manifest match ecosystem-manifest.json v${eco.version} and files on disk.`);
