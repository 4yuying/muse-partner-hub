# Install Manifest Schema (`v1.0.0`)

Every repository in the ecosystem ships an `install-manifest.json` at its root so users (and Muse) can inspect **every file touched** before approving installation.

## Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `schemaVersion` | string | Schema version (`"1.0.0"`). |
| `module` | string | Repository name. |
| `version` | string | Pinned release tag (e.g., `"0.1.0"`). |
| `autoExecuteScripts` | boolean | **Always `false`.** Module scripts are never executed automatically during install. |
| `skills[]` | array | Skills available to copy (`name`, `source`, `target`, `required`, `mode`, optional `pack`). |
| `modifiedFiles[]` | array | Files that may be created or merged (`target`, `action`, `sources`, `note`). |
| `scripts[]` | array | Optional manual scripts (`path`, `autoExecuted: false`, `purpose`). |

## Safe 5-Step Install Contract
1. **Read-only inspect** (`git clone --branch v0.1.0 --depth 1 ...`, read `install-manifest.json`).
2. **Backup** existing `SOUL.md`, `MEMORY.md`, and overlapping `~/workspace/custom-skills/*` folders.
3. **Show diff** of every proposed file copy or template merge.
4. **Explicit user confirmation**.
5. **Apply** only the approved changes. Never auto-run scripts.
