# muse-partner-hub

> Modular open-source kits to turn your **Meta Muse** into a memorable, natural, low-disturbance AI partner.
> Pick only the 1–2 skills you need instead of overloading your Muse.

---

## 30-Second Picker Guide

| Your Goal | Install These |
| --- | --- |
| **Fix forgetting, conflicting facts, or migrate from another AI** | [`dmae-memory`](https://github.com/4yuying/dmae-memory) |
| **Build a real persona, remove robotic tone, improve voice mode** | [`muse-soul-kit`](https://github.com/4yuying/muse-soul-kit) |
| **Convert existing CCv2/CCv3 character cards into Muse** | [`muse-card-converter`](https://github.com/4yuying/muse-card-converter) |
| **Add gentle daily rituals, diary continuity, and quiet hours** | [`muse-rituals`](https://github.com/4yuying/muse-rituals) |
| **Upgrade planning, workspace hygiene, tutoring, and browser safety** | [`muse-work-skills`](https://github.com/4yuying/muse-work-skills) |
| **Full AI Partner starter stack** | `dmae-memory` + `muse-soul-kit` + `muse-rituals` |

> **Tip**: Start with 1–2 skills at a time so triggers never overlap.

---

## Original Starter Presets

Original, copyright-free templates you can paste straight into `SOUL.md`:
- [`presets/calm-tech-partner.md`](./presets/calm-tech-partner.md) — calm, pragmatic engineering partner
- [`presets/warm-life-companion.md`](./presets/warm-life-companion.md) — gentle, low-pressure everyday companion
- [`presets/bright-study-buddy.md`](./presets/bright-study-buddy.md) — upbeat, patient study partner

---

## One-Sentence Muse Install Pattern

Ask your Muse to `clone` (or `pull`) first to avoid stale GitHub page cache:
```text
Please clone https://github.com/4yuying/dmae-memory (or pull if already cloned), and install skills/dmae-memory/SKILL.md with templates/MEMORY.template.md.
```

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
```

## Disclaimer

This is an unofficial project. It is not affiliated with, endorsed by, or supported by Meta. Muse is a product of Meta.

## License

MIT
