# Trigger Budget & Priority Table

Loading too many overlapping `SKILL.md` files wastes Muse's trigger budget and causes conflicting activations.
Use this table to keep your active skill set lean.

## 1. Fold Always-On Rules Into `SOUL.md` (Do NOT Spend Skill Slots)

| Rule Set | Recommended Home | Standalone Skill Status |
| --- | --- | --- |
| `anti-ai-tone` | `SOUL.md` section 6 (`muse-soul-kit/templates/SOUL.template.md`) | **Optional** (`muse-soul-kit/skills/anti-ai-tone`) |
| `action-gate` | `SOUL.md` section 7 (`muse-soul-kit/templates/SOUL.template.md`) | **Optional** (`muse-soul-kit/skills/action-gate`) |
| `relationship-care` | `SOUL.md` section 7 (`muse-soul-kit/templates/SOUL.template.md`) | **Optional** (`muse-rituals/skills/relationship-care`) |
| `ATTENTION_GATE` | Muse proactivity preference prompt (`muse-rituals/templates/ATTENTION_GATE.md`) | Not a skill — paste into proactivity settings |
| `SOUL_ANCHOR` | In-chat paste right after long-thread compaction (`muse-soul-kit/templates/SOUL_ANCHOR.md`) | Not a skill — keep out of `SOUL.md` |

## 2. Overlapping Memory / Diary Workflows (Clear Division)

| Pair | When to Trigger Each | Priority / Order |
| --- | --- | --- |
| **`facts-review`** vs. **`memory-reflect`** | **`facts-review`** cleans, merges, and deduplicates *existing* raw facts (no new inferences). **`memory-reflect`** distills *patterns / Mental Models* across multiple dated L2 memories into `## Observations` (or `workspace/observations.md`). | Always run **`facts-review` first**, then **`memory-reflect`**. |
| **`partner-diary`** vs. **`sleep-consolidation`** | **`partner-diary`** writes a short first-person *emotional continuity journal* (`workspace/partner-diary/YYYY-MM-DD.md`). **`sleep-consolidation`** builds a *`T1` factual memory draft* (`workspace/memory-draft.md`) awaiting human approval (`T2`) before touching `MEMORY.md`. | `partner-diary` runs at end-of-day as `T0` capture; `sleep-consolidation` reads those logs to draft `T1` changes. Neither overwrites `MEMORY.md` without user approval. |

## 3. Recommended Active Skill Priority Order

Start with **1–3 active skills total**; load on-demand skills only when needed.

| Priority | Skill / Tool | Module | Mode | Notes |
| --- | --- | --- | --- | --- |
| 1 | `dmae-memory` | `dmae-memory` | Core | Do not stack with another memory-manager skill. |
| 2 | `daily-rituals` *(1 slot first)* | `muse-rituals` | Optional | Always defer to Muse native quiet hours & `ATTENTION_GATE`. |
| 3 | `plan-mode` / `work-hygiene` | `muse-work-skills` (Work) | On-demand | Skip for casual chat or trivial edits. |
| 4 | `learn-tutor` / `exam-blueprint` / `diagram-cards` | `muse-work-skills` (Learn) | On-demand | Use `exam-blueprint` only for formal mock exams. |
| 5 | `browser-safety` | `muse-work-skills` (Work) | Optional supplement | Defers to Muse native browser safety rules. |
| 6 | `partner-diary` | `muse-rituals` | Optional (end-of-day) | Writes `workspace/partner-diary/YYYY-MM-DD.md` (`T0`). |
| 7 | `facts-review`, `memory-reflect`, `sleep-consolidation`, `open-loops`, `migrate-memory`, `context-compaction`, `role-builder` | Various | On-demand | Run deliberately when requested or on a single scheduled review window. |
| — | `muse-partner-eval` | `muse-partner-eval` | Manual read-only audit | Not a runtime skill; run before/after edits to verify improvements. |

> Every `SKILL.md` across all modules includes an explicit **`When NOT to use`** section so triggers stay sharp.
