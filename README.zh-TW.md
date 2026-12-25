# muse-partner-hub

[English](./README.md) | **繁體中文 (台灣)** | [日本語](./README.ja.md)

> 模組化 Meta Muse AI 夥伴養成工具總目錄：按需挑選 1–2 個 Skill 安裝，不塞爆你的 Muse。
>
> **第一次來？** 直接看 3 個真實上手範例：[`docs/EXAMPLES.md`](./docs/EXAMPLES.md)。

---

## 30 秒選配決策圖

```mermaid
flowchart TD
    Start["你想先改善 Muse 的哪一塊？"] --> Q1{"主要目標"}
    Q1 -->|"記憶健忘 / 衝突"| M["dmae-memory（建議先用 Lite）"]
    Q1 -->|"角色靈魂 / 去 AI 味"| S["muse-soul-kit"]
    Q1 -->|"匯入 CCv2/CCv3 角色卡"| C["muse-card-converter"]
    Q1 -->|"每日儀式 / 夥伴日記"| R["muse-rituals（先開 1 個時段）"]
    Q1 -->|"專案規劃 / 檔案整理"| W["muse-work-skills（Work Pack）"]
    Q1 -->|"學習輔導 / 考卷 / 圖卡"| L["muse-work-skills（Learn Pack）"]
```

| 你的目標 | 推薦安裝（固定版本 `v0.1.1`） |
| --- | --- |
| **解決健忘、記憶打架、從別的 AI 搬家** | [`dmae-memory`](https://github.com/4yuying/dmae-memory) |
| **打造專屬人設、去掉機器人味、語音更自然** | [`muse-soul-kit`](https://github.com/4yuying/muse-soul-kit) |
| **把 CCv2/CCv3 角色卡轉成 Muse 檔案** | [`muse-card-converter`](https://github.com/4yuying/muse-card-converter) |
| **低打擾早午晚安儀式、日記連續感、安靜時段** | [`muse-rituals`](https://github.com/4yuying/muse-rituals) |
| **Work Pack：規劃模式、目錄整潔、瀏覽器安全補強** | [`muse-work-skills` (Work Pack)](https://github.com/4yuying/muse-work-skills#work-pack-planning-files--safe-browsing) |
| **Learn Pack：陪伴教學、命題藍圖、SVG 學習圖卡** | [`muse-work-skills` (Learn Pack)](https://github.com/4yuying/muse-work-skills#learn-pack-tutoring-exams--visual-cards) |
| **完整 AI 夥伴起步組合** | `dmae-memory` (Lite) + `muse-soul-kit` + `muse-rituals` (先開 1 個時段) |

> 安裝超過 2–3 個 Skill 前，建議先看 [`docs/TRIGGER_BUDGET.md`](./docs/TRIGGER_BUDGET.md) 與 [`docs/COMPATIBILITY_MATRIX.md`](./docs/COMPATIBILITY_MATRIX.md)。

---

## 安全安裝流程（固定版本 `v0.1.1`）

本專案**不會自動執行任何腳本**（詳見 [`docs/INSTALL_MANIFEST_SCHEMA.md`](./docs/INSTALL_MANIFEST_SCHEMA.md) 與 [`ecosystem-manifest.json`](./ecosystem-manifest.json)）。

1. **唯讀審查與 dry-run 預覽**：
   ```bash
   git clone --branch v0.1.1 --depth 1 https://github.com/4yuying/muse-partner-hub.git
   node muse-partner-hub/scripts/install-dry-run.mjs
   ```
   可用 `--module dmae-memory` 單獨預覽，**完全不寫入任何檔案**。
2. **備份**既有的 `SOUL.md`、`MEMORY.md` 與同名 Skill 資料夾。
3. **檢視 diff**：確認要合併的區塊與複製的檔案。
4. **明確確認**後才套用。
5. **套用**選定模組固定 `v0.1.1` 的核准項目。

### 移除與回滾
- 將備份的 `SOUL.md`、`MEMORY.md` 還原。
- 刪除已複製到 `~/workspace/custom-skills/` 的資料夾。

---

## 重要文件
- [`docs/EXAMPLES.md`](./docs/EXAMPLES.md) — 3 個真實上手情境範例
- [`docs/COMPATIBILITY_MATRIX.md`](./docs/COMPATIBILITY_MATRIX.md) — Muse 原生功能相容性與衝突優先順序對照表
- [`docs/TRIGGER_BUDGET.md`](./docs/TRIGGER_BUDGET.md) — Trigger 預算與常駐規則分流
- [`ecosystem-manifest.json`](./ecosystem-manifest.json) — 總安裝清單（`v0.1.1`）
- [`CHANGELOG.md`](./CHANGELOG.md) — 版本紀錄

## 免責聲明
本專案為非官方開源工具，與 Meta 無關，也未獲得 Meta 認可或支持。Muse 為 Meta 之產品。

## 授權
MIT
