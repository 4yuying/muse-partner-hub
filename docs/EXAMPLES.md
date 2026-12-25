# 新手上路情境範例（3 個真實案例）

> 不確定要裝哪幾個模組？直接照你現在最想解決的情境複製貼上即可。

---

## 情境一：把 Muse 養成人格夥伴

- **選用模組**：[`muse-soul-kit`](https://github.com/4yuying/muse-soul-kit)（`v0.1.1`）
- **先看哪份文件**：[`docs/STYLE_EXAMPLES.md`](https://github.com/4yuying/muse-soul-kit/blob/v0.1.1/docs/STYLE_EXAMPLES.md)（先挑好 1 種風格）＋ [`docs/MERGE_MAP.md`](https://github.com/4yuying/muse-soul-kit/blob/v0.1.1/docs/MERGE_MAP.md)
- **貼給 Muse 的指令**：
  ```text
  請唯讀檢視 https://github.com/4yuying/muse-soul-kit（固定 tag v0.1.1）的
  install-manifest.json、templates/SOUL.template.md 與 styles/03_healing.md。
  先備份我目前的 SOUL.md，幫我保留原本的名字與邊界，產生合併後的 diff 給我看，
  我確認後再套用。
  ```
- **預期結果**：
  - 回覆去掉「不是……而是……」與制式開場白（`Great question!`）
  - 疲憊時會先接住情緒、回覆變短，不會突然丟出 10 點長篇建議
  - `anti-ai-tone`、`action-gate`、`relationship-care` 直接常駐在 `SOUL.md`，不浪費額外 Skill trigger

---

## 情境二：修好亂掉的記憶

- **選用模組**：[`dmae-memory`](https://github.com/4yuying/dmae-memory)（`v0.1.1`）
- **先選哪份範本**：新手選 `templates/MEMORY.lite.md`（**只選一份**，不要跟完整版混裝）
- **貼給 Muse 的指令**：
  ```text
  請唯讀檢視 https://github.com/4yuying/dmae-memory（固定 tag v0.1.1）的
  docs/MUSE_COEXISTENCE.md、templates/MEMORY.lite.md 與 skills/dmae-memory/SKILL.md。
  先備份我目前的 MEMORY.md，保留 Muse 原生的 Facts/Preferences/Commitments，
  把現有混亂的記憶整理成 diff（每筆附簡短原話證據與狀態），我確認後再套用。
  ```
- **預期結果**：
  - 每筆長期事實都標註 `current / historical / uncertain / revoked`
  - 你明確刪除或更正過的舊偏好不會再從舊對話「復活」
  - 之後想升級超過 50 筆記憶時，再切換成完整版並用 `node dmae-lite/validate-memory.mjs` 自動檢查

---

## 情境三：低打擾日常陪伴

- **選用模組**：[`muse-rituals`](https://github.com/4yuying/muse-rituals)（`v0.1.1`）
- **推薦試用節奏**：**一次只開 1 個時段**（例如先試晚安），用順了再開其他時段
- **貼給 Muse 的指令**：
  ```text
  請唯讀檢視 https://github.com/4yuying/muse-rituals（固定 tag v0.1.1）的
  install-manifest.json、skills/daily-rituals/SKILL.md 與 skills/partner-diary/SKILL.md。
  請只幫我啟用「晚間 22:00」一個時段的低打擾回顧（2–3 句、不提排程、遵守我的原生安靜時段），
  日記若啟用請存到 workspace/partner-diary/YYYY-MM-DD.md 且絕不寫入敏感資料。
  ```
- **預期結果**：
  - 晚間只在非安靜時段輕輕問候 2–3 句，沒回覆也不會連續追問
  - 隔天打招呼時會自然接住昨天日記裡的一件小事，不會把整篇日記背出來
