# muse-partner-hub

**English** | [繁體中文 (台灣)](./README.zh-TW.md) | [日本語](./README.ja.md)

> Modular open-source kits to turn your **Meta Muse** into a memorable, natural, low-disturbance AI partner.
> Pick only the 1–2 skills you need instead of overloading your Muse.
>
> **New here?** Start with the 3 real-world walkthroughs in [`docs/EXAMPLES.md`](./docs/EXAMPLES.md) (zh-TW).

---

## Ecosystem Architecture (7 Repos)

```mermaid
flowchart LR
    Hub["muse-partner-hub<br/>Picker, manifests & CI"] --> Mem["dmae-memory<br/>Memory, Reflect & T0->T1->T2"]
    Hub --> Soul["muse-soul-kit<br/>SOUL, tone, voice & anchor"]
    Hub --> Card["muse-card-converter<br/>CCv2/CCv3 -> SOUL/MEMORY"]
    Hub --> Rit["muse-rituals<br/>Rituals, diary & Attention Gate"]
    Hub --> Work["muse-work-skills<br/>Work Pack & Learn Pack"]
    Hub --> Eval["muse-partner-eval<br/>20 core + 5 bonus audit"]
    Card -.->|"outputs drafts"| Mem
    Card -.->|"outputs drafts"| Soul
    Rit -.->|"T0 diary logs"| Mem
    Eval -.->|"scores before/after"| Soul
    Eval -.->|"scores before/after"| Mem
```

---

## 30-Second Picker Flowchart

```mermaid
flowchart TD
    Start["What do you want to improve in Muse?"] --> Q1{"Main goal?"}
    Q1 -->|"Memory & forgetting"| M["dmae-memory (Start with Lite)"]
    Q1 -->|"Persona & natural tone"| S["muse-soul-kit"]
    Q1 -->|"Import existing character card"| C["muse-card-converter"]
    Q1 -->|"Daily rhythm & diary"| R["muse-rituals (1 slot first)"]
    Q1 -->|"Project planning & files"| W["muse-work-skills (Work Pack)"]
    Q1 -->|"Study, exams & SVG cards"| L["muse-work-skills (Learn Pack)"]
    Q1 -->|"Test if edits actually helped"| E["muse-partner-eval (20 scenarios)"]
```

| Your Goal | Install These |
| --- | --- |
| **Fix forgetting, Reflect, sleep consolidation, or qmd scaling** | [`dmae-memory`](https://github.com/4yuying/dmae-memory) (`v0.3.1`) |
| **Build a real persona, voice calibration, 5-line re-anchor card** | [`muse-soul-kit`](https://github.com/4yuying/muse-soul-kit) (`v0.3.1`) |
| **Convert existing CCv2/CCv3 character cards into Muse** | [`muse-card-converter`](https://github.com/4yuying/muse-card-converter) (`v0.1.2`) |
| **Add gentle daily rituals, diary continuity, and Attention Gate** | [`muse-rituals`](https://github.com/4yuying/muse-rituals) (`v0.2.1`) |
| **Work Pack: planning, folder hygiene, supplemental browser safety** | [`muse-work-skills` (Work Pack)](https://github.com/4yuying/muse-work-skills#work-pack-planning-files--safe-browsing) (`v0.1.2`) |
| **Learn Pack: Socratic tutoring, exam blueprints, SVG cards** | [`muse-work-skills` (Learn Pack)](https://github.com/4yuying/muse-work-skills#learn-pack-tutoring-exams--visual-cards) (`v0.1.2`) |
| **Score Before vs. After (20 core + 5 LongMemEval bonus)** | [`muse-partner-eval`](https://github.com/4yuying/muse-partner-eval) (`v0.3.0`) |
| **Full AI Partner starter stack** | `dmae-memory` (Lite) + `muse-soul-kit` + `muse-rituals` (1 slot) |

> **Tip**: Check [`docs/TRIGGER_BUDGET.md`](./docs/TRIGGER_BUDGET.md) and [`docs/COMPATIBILITY_MATRIX.md`](./docs/COMPATIBILITY_MATRIX.md) before enabling more than 2–3 skills.

---

## Safe Installation Workflow (`v0.3.1`)

No scripts are executed automatically (see [`docs/INSTALL_MANIFEST_SCHEMA.md`](./docs/INSTALL_MANIFEST_SCHEMA.md) and [`ecosystem-manifest.json`](./ecosystem-manifest.json)).

1. **Read-only inspect** (pinned release tag `v0.3.1`):
   ```bash
   git clone --branch v0.3.1 --depth 1 https://github.com/4yuying/muse-partner-hub.git
   node muse-partner-hub/scripts/install-dry-run.mjs
   ```
   Pass `--module <name>` (e.g. `--module dmae-memory`) to preview a single module with **zero writes**.
2. **Back up** existing `SOUL.md`, `MEMORY.md`, and any matching `~/workspace/custom-skills/*` folders.
3. **Show diff** for every proposed template merge or skill copy.
4. **Confirm** explicitly before making changes.
5. **Apply** only the approved items from each module's pinned release tag.

### Uninstall / Rollback
- Restore backed-up `SOUL.md` and `MEMORY.md`.
- Remove any copied folders from `~/workspace/custom-skills/`.

---

## Original Starter Presets

Original, copyright-free templates you can paste straight into `SOUL.md`:
- [`presets/calm-tech-partner.md`](./presets/calm-tech-partner.md) — calm, pragmatic engineering partner
- [`presets/warm-life-companion.md`](./presets/warm-life-companion.md) — gentle, low-pressure everyday companion
- [`presets/bright-study-buddy.md`](./presets/bright-study-buddy.md) — upbeat, patient study partner

---

## Key Guides
- [`docs/EXAMPLES.md`](./docs/EXAMPLES.md) — 4 real-world onboarding scenarios (zh-TW)
- [`docs/COMPATIBILITY_MATRIX.md`](./docs/COMPATIBILITY_MATRIX.md) — Muse native features vs. module scope & conflict precedence
- [`docs/TRIGGER_BUDGET.md`](./docs/TRIGGER_BUDGET.md) — always-on `SOUL.md` rules vs. optional skills & trigger priority
- [`docs/INSTALL_MANIFEST_SCHEMA.md`](./docs/INSTALL_MANIFEST_SCHEMA.md) — manifest schema & safety contract
- [`ecosystem-manifest.json`](./ecosystem-manifest.json) — machine-readable master manifest (`v0.3.1`)
- [`CHANGELOG.md`](./CHANGELOG.md) — release history

---

## Credits & Origin

Generalized from open-source architectures across **Cyrene-Agent** (`Playa-Cyrene/Cyrene-Agent`, `4yuying/Cyrene-Agent`) and **Project AIRI** (`moeru-ai/airi`).

## Skill Validation

Run the built-in auditor to verify every `SKILL.md` across all sibling modules:
```bash
node scripts/audit-skills.mjs
node scripts/check-manifests.mjs
```

## Disclaimer

This is an unofficial project. It is not affiliated with, endorsed by, or supported by Meta. Muse is a product of Meta.

## License

MIT
