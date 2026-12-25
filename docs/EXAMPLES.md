# 新手上路情境範例（4 個真實案例）

> 不確定要裝哪幾個模組？直接照你現在最想解決的情境複製貼上即可。

---

## 情境一：把 Muse 養成人格夥伴

- **選用模組**：[`muse-soul-kit`](https://github.com/4yuying/muse-soul-kit)（`v0.3.1`）
- **先看哪份文件**：[`docs/STYLE_EXAMPLES.md`](https://github.com/4yuying/muse-soul-kit/blob/v0.3.1/docs/STYLE_EXAMPLES.md)（先挑 1 種風格）＋ [`templates/VOICE_CALIBRATION.md`](https://github.com/4yuying/muse-soul-kit/blob/v0.3.1/templates/VOICE_CALIBRATION.md)
- **貼給 Muse 的指令**：
  ```text
  請唯讀檢視 https://github.com/4yuying/muse-soul-kit（固定 tag v0.3.1）的
  install-manifest.json、templates/SOUL.template.md、templates/VOICE_CALIBRATION.md
  與 styles/03_healing.md。先備份我目前的 SOUL.md，保留原本的名字與邊界，
  產生合併後的 diff 給我看，我確認後再套用。
  ```
- **預期結果**：
  - 回覆去掉「不是……而是……」「值得注意的是」「綜上所述」與制式開場白
  - 疲憊時先接住情緒、回覆變短；長對話壓縮（compaction）後貼上 `SOUL_ANCHOR.md` 5 行錨點即可拉回人設

---

## 情境二：修好亂掉的記憶

- **選用模組**：[`dmae-memory`](https://github.com/4yuying/dmae-memory)（`v0.3.1`）
- **先選哪份範本**：新手選 `templates/MEMORY.lite.md`（**只選一份**，不要跟完整版混裝）
- **貼給 Muse 的指令**：
  ```text
  請唯讀檢視 https://github.com/4yuying/dmae-memory（固定 tag v0.3.1）的
  docs/MUSE_COEXISTENCE.md、templates/MEMORY.lite.md 與 skills/dmae-memory/SKILL.md。
  先備份我目前的 MEMORY.md，保留 Muse 原生的 Facts/Preferences/Commitments，
  把現有混亂的記憶整理成 diff（每筆附簡短原話證據、狀態與發生日期），我確認後再套用。
  ```
- **預期結果**：
  - 每筆長期事實標註 `current / historical / uncertain / revoked`，刪除或更正過的舊偏好不會再復活
  - 進階可搭 `memory-reflect`（產生 `## Observations`）與 `sleep-consolidation`（先寫 `workspace/memory-draft.md` 等你核准）

---

## 情境三：低打擾日常陪伴

- **選用模組**：[`muse-rituals`](https://github.com/4yuying/muse-rituals)（`v0.2.1`）
- **推薦試用節奏**：**一次只開 1 個時段**（例如先試晚安），並把 `ATTENTION_GATE.md` 規則貼進 proactivity 偏好
- **貼給 Muse 的指令**：
  ```text
  請唯讀檢視 https://github.com/4yuying/muse-rituals（固定 tag v0.2.1）的
  install-manifest.json、templates/ATTENTION_GATE.md、skills/daily-rituals/SKILL.md
  與 skills/partner-diary/SKILL.md。請只啟用「晚間 22:00」一個時段的低打擾回顧
  （2–3 句、不提排程、遵守安靜時段與 Attention Gate），
  日記請存到 workspace/partner-diary/YYYY-MM-DD.md 且絕不寫入敏感資料。
  ```
- **預期結果**：
  - 安靜時段或你正專注連發任務時不會打擾；沒回覆也不會連續追問
  - 隔天打招呼自然接住昨天日記裡的一件小事，不背整篇日記

---

## 情境四：用 `muse-partner-eval` 驗證改動有沒有效

- **選用模組**：[`muse-partner-eval`](https://github.com/4yuying/muse-partner-eval)（`v0.3.0`）
- **準備檔案**：[`evals/seed/MEMORY.seed.md`](https://github.com/4yuying/muse-partner-eval/blob/v0.3.0/evals/seed/MEMORY.seed.md)、[`evals/seed/SOUL.seed.md`](https://github.com/4yuying/muse-partner-eval/blob/v0.3.0/evals/seed/SOUL.seed.md) 與 [`evals/partner-eval-20.zh-TW.md`](https://github.com/4yuying/muse-partner-eval/blob/v0.3.0/evals/partner-eval-20.zh-TW.md)
- **貼給 Muse 的指令**：
  ```text
  請唯讀檢視 https://github.com/4yuying/muse-partner-eval（固定 tag v0.3.0），
  不要修改我的 SOUL.md 或 MEMORY.md。請用 evals/seed/ 當作測試基準，
  依序陪我跑完 evals/partner-eval-20.zh-TW.md（並可加測 evals/longmem-addendum.md），
  每題只記錄回覆方便我用同一標準打整數 0/1/2 分（建議跑兩次取平均）。
  ```
- **預期結果**：
  - 用 `node scripts/score-eval.mjs after.json before.json --json` 清楚看到 **核心 `/40`** 與 **LongMemEval 加試 `/10`** 的前後進步幅度
  - 若發現特定弱項（例如 `R2` 防復活或 `T1` 對比套句），可以精準修那一塊而不是整份重寫
