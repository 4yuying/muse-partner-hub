# muse-partner-hub

**English** | [繁體中文 (台灣)](./README.zh-TW.md) | [日本語](./README.ja.md)

> Modular open-source kits to turn your **Meta Muse** into a memorable, natural, low-disturbance AI partner.
> Pick only the 1–2 skills you need instead of overloading your Muse.
>
> **New here?** Start with the 3 real-world walkthroughs in [`docs/EXAMPLES.md`](./docs/EXAMPLES.md) (zh-TW).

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
```

| Your Goal | Install These (`v0.1.1`) |
| --- | --- |
| **Fix forgetting, conflicting facts, or migrate from another AI** | [`dmae-memory`](https://github.com/4yuying/dmae-memory) |
| **Build a real persona, remove robotic tone, improve voice mode** | [`muse-soul-kit`](https://github.com/4yuying/muse-soul-kit) |
| **Convert existing CCv2/CCv3 character cards into Muse** | [`muse-card-converter`](https://github.com/4yuying/muse-card-converter) |
| **Add gentle daily rituals, diary continuity, and quiet hours** | [`muse-rituals`](https://github.com/4yuying/muse-rituals) |
| **Work Pack: planning, folder hygiene, supplemental browser safety** | [`muse-work-skills` (Work Pack)](https://github.com/4yuying/muse-work-skills#work-pack-planning-files--safe-browsing) |
| **Learn Pack: Socratic tutoring, exam blueprints, SVG cards** | [`muse-work-skills` (Learn Pack)](https://github.com/4yuying/muse-work-skills#learn-pack-tutoring-exams--visual-cards) |
| **Full AI Partner starter stack** | `dmae-memory` (Lite) + `muse-soul-kit` + `muse-rituals` (1 slot) |

> **Tip**: Check [`docs/TRIGGER_BUDGET.md`](./docs/TRIGGER_BUDGET.md) and [`docs/COMPATIBILITY_MATRIX.md`](./docs/COMPATIBILITY_MATRIX.md) before enabling more than 2–3 skills.

---

## Safe Installation Workflow (`v0.1.1`)

No scripts are executed automatically (see [`docs/INSTALL_MANIFEST_SCHEMA.md`](./docs/INSTALL_MANIFEST_SCHEMA.md) and [`ecosystem-manifest.json`](./ecosystem-manifest.json)).

1. **Read-only inspect** (pinned release tag `v0.1.1`):
   ```bash
   git clone --branch v0.1.1 --depth 1 https://github.com/4yuying/muse-partner-hub.git
   node muse-partner-hub/scripts/install-dry-run.mjs
   ```
   Pass `--module <name>` (e.g. `--module dmae-memory`) to preview a single module with **zero writes**.
2. **Back up** existing `SOUL.md`, `MEMORY.md`, and any matching `~/workspace/custom-skills/*` folders.
3. **Show diff** for every proposed template merge or skill copy.
4. **Confirm** explicitly before making changes.
5. **Apply** only the approved items from the chosen module's pinned `v0.1.1` tag.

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
- [`docs/EXAMPLES.md`](./docs/EXAMPLES.md) — 3 real-world onboarding scenarios (zh-TW)
- [`docs/COMPATIBILITY_MATRIX.md`](./docs/COMPATIBILITY_MATRIX.md) — Muse native features vs. module scope & conflict precedence
- [`docs/TRIGGER_BUDGET.md`](./docs/TRIGGER_BUDGET.md) — always-on `SOUL.md` rules vs. optional skills & trigger priority
- [`docs/INSTALL_MANIFEST_SCHEMA.md`](./docs/INSTALL_MANIFEST_SCHEMA.md) — manifest schema & safety contract
- [`ecosystem-manifest.json`](./ecosystem-manifest.json) — machine-readable master manifest (`v0.1.1`)
- [`CHANGELOG.md`](./CHANGELOG.md) — release history

---

## Related Open-Source Projects

> External links remain under each repository's own license (`MIT` or `Apache-2.0`).

| Layer | Repository | License | Role |
| --- | --- | --- | --- |
| **API Bridge** | [`uezo/muse-proxy`](https://github.com/uezo/muse-proxy) | `MIT` | Access Meta Muse from any app via an OpenAI-compatible HTTP API |
| **Avatar & Voice Space** | [`nyosegawa/muse-talk`](https://github.com/nyosegawa/muse-talk) | `Apache-2.0` | Ask Muse for a voice + 10-expression talking character space |
| **CPU TTS (Muse-first)** | [`nyosegawa/irodori-cpu`](https://github.com/nyosegawa/irodori-cpu) · [`koneko-cpu`](https://github.com/nyosegawa/koneko-cpu) | `Apache-2.0` | Fast CPU-only Japanese / multilingual TTS runtimes |
| **Local Speech Engine** | [`nyosegawa/speech.cpp`](https://github.com/nyosegawa/speech.cpp) | `MIT` | ggml TTS / ASR / Silero VAD with OpenAI-compatible server |
| **3D / Avatar Frameworks** | [`uezo/ChatdollKit`](https://github.com/uezo/ChatdollKit) · [`aiavatarkit`](https://github.com/uezo/aiavatarkit) · [`litests`](https://github.com/uezo/litests) | `Apache-2.0` | 3D/avatar chatbot & lightweight speech-to-speech stacks |
| **Realtime Desktop & Diary** | [`nyosegawa/asist`](https://github.com/nyosegawa/asist) | `MIT` | Realtime voice assistant with daily partner diary continuity |
| **Memory Alternatives** | [`uezo/chatmemory`](https://github.com/uezo/chatmemory) (`Apache-2.0`) · [`uezo/llm-memory-tool`](https://github.com/uezo/llm-memory-tool) (`MIT`) | Mixed | Omnichannel PostgreSQL memory & tool-calling memory experiments |
| **Waifu Suite** | [`uezo/WaifuOS`](https://github.com/uezo/WaifuOS) | `Apache-2.0` | All-in-one multi-channel waifu runtime ("lives her days") |
| **Async Agent Tasks** | [`nyosegawa/agent-task`](https://github.com/nyosegawa/agent-task) | `MIT` | Append-only JSONL task CLI for humans & coding agents |
| **Visual Style Picker** | [`nyosegawa/swipe-pick`](https://github.com/nyosegawa/swipe-pick) | `MIT` | Phone swipe UI to pick generated visual candidates |
| **Paper Reading** | [`nyosegawa/paper-reader-ochiai-method`](https://github.com/nyosegawa/paper-reader-ochiai-method) | `MIT` | Ochiai-method academic paper reader |
| **Security Defense** | [`nyosegawa/openclaw-defender`](https://github.com/nyosegawa/openclaw-defender) | `MIT` | Zero-dep 3-layer prompt injection defence (`<1ms` sync rules) |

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
