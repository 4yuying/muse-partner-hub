# Changelog

All notable changes to `muse-partner-hub` are documented in this file.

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
