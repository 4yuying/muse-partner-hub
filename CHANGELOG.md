# Changelog

All notable changes to `muse-partner-hub` are documented in this file.

## [0.3.1] - 2026-12-25

### Added
- Ecosystem relationship diagram at the top of `README.md`, `README.zh-TW.md`, and `README.ja.md`.
- Updated `docs/TRIGGER_BUDGET.md` and `docs/COMPATIBILITY_MATRIX.md` covering `memory-reflect`, `sleep-consolidation`, `ATTENTION_GATE`, `SOUL_ANCHOR`, and `muse-partner-eval`, including `facts-review` vs. `memory-reflect` and `partner-diary` vs. `sleep-consolidation` divisions.
- Updated `docs/EXAMPLES.md` to current pinned tags and added a 4th scenario using `muse-partner-eval`.
- Synced `ecosystem-manifest.json` across all 7 repos (`dmae-memory v0.3.1`, `muse-soul-kit v0.3.1`, `muse-rituals v0.2.1`, `muse-partner-eval v0.3.0`, `muse-card-converter v0.1.2`, `muse-work-skills v0.1.2`).
- Release checksums published as `SHA256SUMS.txt` on the `v0.3.1` GitHub Release.

## [0.3.0] - 2026-12-25

### Added
- Updated `ecosystem-manifest.json`, READMEs, and CI for **19 skills** across 7 repos:
  - `dmae-memory` `v0.3.0` (`sleep-consolidation` `T0 -> T1 -> T2` gate + `SCALING_WITH_QMD.md`)
  - `muse-soul-kit` `v0.3.0` (`SOUL_ANCHOR.md` 5-line re-anchor card)
  - `muse-partner-eval` `v0.2.0` (`longmem-addendum.md` 5 bonus LongMemEval scenarios)
- Release checksums published as `SHA256SUMS.txt` on the `v0.3.0` GitHub Release.

## [0.2.0] - 2026-12-25

### Added
- Added [`muse-partner-eval`](https://github.com/4yuying/muse-partner-eval) (`v0.1.0`) — 20-scenario self-audit eval suite to measure Before/After partner quality.
- Updated `ecosystem-manifest.json` and `check-manifests.mjs` to support per-module semantic versions (`dmae-memory`, `muse-soul-kit`, `muse-rituals` at `v0.2.0`; `muse-card-converter`, `muse-work-skills` at `v0.1.1`; `muse-partner-eval` at `v0.1.0`).
- Updated `audit-skills.mjs` and CI to check all **7 repos** and **18 skills**.
- Removed the external `Related Open-Source Projects` table from `README.md` / `README.ja.md`.
- Release checksums published as `SHA256SUMS.txt` on the `v0.2.0` GitHub Release.

## [0.1.1] - 2026-12-25

### Fixed
- `ecosystem-manifest.json` and `scripts/install-dry-run.mjs` now display `dmae-memory` templates (`MEMORY.lite.md` vs. `MEMORY.template.md`) as `PICK-ONE` so users choose one instead of merging both.

### Added
- `scripts/check-manifests.mjs` verifying consistency across `ecosystem-manifest.json`, each module's `install-manifest.json`, and files on disk.
- `docs/EXAMPLES.md` (zh-TW) with three real-world onboarding scenarios and copy-paste prompts.
- `README.ja.md` and unified EN / zh-TW / JA language-switcher header.
- GitHub Actions CI (`.github/workflows/ci.yml`) checking out all 5 sibling repos and running `audit-skills.mjs`, `check-manifests.mjs`, `install-dry-run.mjs` (full, single-module, invalid-module error check), manifest JSON, and relative Markdown links.
- Release checksums published as `SHA256SUMS.txt` on the `v0.1.1` GitHub Release.

## [0.1.0] - 2026-12-25

### Added
- `docs/INSTALL_MANIFEST_SCHEMA.md`, `install-manifest.json`, and `ecosystem-manifest.json`.
- `scripts/install-dry-run.mjs` and updated `scripts/audit-skills.mjs`.
- `docs/COMPATIBILITY_MATRIX.md` and `docs/TRIGGER_BUDGET.md`.
- Mermaid 30-second picker flowchart, Work vs. Learn split, starter presets, and `README.zh-TW.md`.
