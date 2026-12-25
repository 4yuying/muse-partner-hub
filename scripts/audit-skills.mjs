#!/usr/bin/env node
/**
 * audit-skills — Lightweight validator for Agent Skills across sibling repos.
 * Checks YAML frontmatter, kebab-case name matching folder name, description length,
 * line count (< 500), unexpected README.md inside skill folders, and 'When NOT to use' section.
 */
import fs from "node:fs";
import path from "node:path";

const hubRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const ecosystemRoot = path.resolve(hubRoot, "..");
const REPOS = [
  "dmae-memory",
  "muse-soul-kit",
  "muse-card-converter",
  "muse-rituals",
  "muse-work-skills",
  "muse-partner-eval",
  "muse-partner-hub",
];

let errors = 0;
let checked = 0;

for (const repo of REPOS) {
  const skillsDir = path.join(ecosystemRoot, repo, "skills");
  if (!fs.existsSync(skillsDir)) continue;
  for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = path.join(skillsDir, entry.name);
    const skillPath = path.join(dir, "SKILL.md");
    checked++;

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.name)) {
      console.error(`FAIL [${repo}/${entry.name}]: folder name is not lowercase kebab-case`);
      errors++;
    }
    if (fs.existsSync(path.join(dir, "README.md"))) {
      console.error(`FAIL [${repo}/${entry.name}]: unexpected README.md inside skill folder`);
      errors++;
    }
    if (!fs.existsSync(skillPath)) {
      console.error(`FAIL [${repo}/${entry.name}]: missing SKILL.md`);
      errors++;
      continue;
    }

    const raw = fs.readFileSync(skillPath, "utf8");
    const lines = raw.split(/\r?\n/);
    if (lines.length > 500) {
      console.error(`FAIL [${repo}/${entry.name}]: SKILL.md exceeds 500 lines (${lines.length})`);
      errors++;
    }

    const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!match) {
      console.error(`FAIL [${repo}/${entry.name}]: missing YAML frontmatter`);
      errors++;
      continue;
    }
    const fm = match[1];
    const nameMatch = fm.match(/^name:\s*(.+)$/m);
    const descMatch = fm.match(/^description:\s*(.+)$/m);
    const fmName = nameMatch?.[1]?.trim();
    const fmDesc = descMatch?.[1]?.trim();

    if (fmName !== entry.name) {
      console.error(`FAIL [${repo}/${entry.name}]: frontmatter name '${fmName}' !== folder '${entry.name}'`);
      errors++;
    }
    if (!fmDesc || fmDesc.length < 20) {
      console.error(`FAIL [${repo}/${entry.name}]: missing or too-short description`);
      errors++;
      continue;
    }
    if (!/^##\s+When NOT to use\b/im.test(raw)) {
      console.error(`FAIL [${repo}/${entry.name}]: missing '## When NOT to use' section`);
      errors++;
      continue;
    }
    console.log(`PASS [${repo}/${entry.name}] (${lines.length} lines, desc ${fmDesc.length} chars)`);
  }
}

console.log(`\nChecked ${checked} skill(s): ${errors} error(s).`);
if (errors > 0) process.exit(1);
