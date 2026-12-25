# Trigger Budget & Priority Table

Loading too many overlapping `SKILL.md` files wastes Muse's trigger budget and causes conflicting activations.
Use this table to keep your active skill set lean.

## 1. Fold Always-On Rules Into `SOUL.md` (Do NOT Spend Skill Slots)

| Rule Set | Recommended Home | Standalone Skill Status |
| --- | --- | --- |
| `anti-ai-tone` | `SOUL.md` section 6 (`muse-soul-kit/templates/SOUL.template.md`) | **Optional** (`muse-soul-kit/skills/anti-ai-tone`) |
| `action-gate` | `SOUL.md` section 7 (`muse-soul-kit/templates/SOUL.template.md`) | **Optional** (`muse-soul-kit/skills/action-gate`) |
| `relationship-care` | `SOUL.md` section 7 (`muse-soul-kit/templates/SOUL.template.md`) | **Optional** (`muse-rituals/skills/relationship-care`) |

## 2. Recommended Active Skill Priority Order

Start with **1–3 active skills total**; load on-demand skills only when needed.

| Priority | Skill | Module | Mode | Conflicts / Mutual Exclusions |
| --- | --- | --- | --- | --- |
| 1 | `dmae-memory` | `dmae-memory` | Core | Do not stack with another memory-manager skill. |
| 2 | `daily-rituals` *(1 slot first)* | `muse-rituals` | Optional | Defers to Muse native quiet hours. |
| 3 | `plan-mode` / `work-hygiene` | `muse-work-skills` (Work) | On-demand | Do not trigger for casual chat or trivial edits. |
| 4 | `learn-tutor` / `exam-blueprint` / `diagram-cards` | `muse-work-skills` (Learn) | On-demand | Use `exam-blueprint` only for formal mock exams, not casual drills. |
| 5 | `browser-safety` | `muse-work-skills` (Work) | Optional supplement | Defers to Muse native browser safety rules. |
| 6 | `partner-diary` | `muse-rituals` | Optional (end-of-day) | Writes `workspace/partner-diary/YYYY-MM-DD.md`; do not mix with `dmae-memory` facts. |
| 7 | `open-loops`, `facts-review`, `migrate-memory`, `context-compaction`, `role-builder` | Various | On-demand | Run only when explicitly requested. |

> Every `SKILL.md` across all modules includes an explicit **`When NOT to use`** section so triggers stay sharp.
