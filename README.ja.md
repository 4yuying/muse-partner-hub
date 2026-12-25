# muse-partner-hub

[English](./README.md) | [繁體中文 (台灣)](./README.zh-TW.md) | **日本語**

> **Meta Muse** を「忘れにくく、自然で、邪魔にならない」AI パートナーに育てるためのモジュール式オープンソースキット集。
> 必要な 1〜2 個のスキルだけを選んで導入できます。

まず実践例を見たい方は [`docs/EXAMPLES.md`](./docs/EXAMPLES.md)（繁体字中国語）もご覧ください。

---

## エコシステム全体図（7 リポジトリ）

```mermaid
flowchart LR
    Hub["muse-partner-hub<br/>案内 / Manifest / CI"] --> Mem["dmae-memory<br/>記憶・Reflect・T0->T1->T2"]
    Hub --> Soul["muse-soul-kit<br/>SOUL・口調・5 行アンカー"]
    Hub --> Card["muse-card-converter<br/>CCv2/CCv3 変換"]
    Hub --> Rit["muse-rituals<br/>リチュアル・日記・Attention Gate"]
    Hub --> Work["muse-work-skills<br/>Work / Learn パック"]
    Hub --> Eval["muse-partner-eval<br/>20+5 評価テスト"]
```

---

## 30 秒セレクター

```mermaid
flowchart TD
    Start["Muse のどこを改善したいですか？"] --> Q1{"主な目的"}
    Q1 -->|"記憶の保持・矛盾防止"| M["dmae-memory（Lite 推奨）"]
    Q1 -->|"人格づくり・自然な口調"| S["muse-soul-kit"]
    Q1 -->|"CCv2/CCv3 キャラカード移行"| C["muse-card-converter"]
    Q1 -->|"毎日のリズム・日記"| R["muse-rituals（まず 1 枠）"]
    Q1 -->|"計画・ファイル整理"| W["muse-work-skills（Work Pack）"]
    Q1 -->|"学習支援・模試・図解"| L["muse-work-skills（Learn Pack）"]
    Q1 -->|"変更効果を測定"| E["muse-partner-eval（20 問テスト）"]
```

| 目的 | 導入するモジュール |
| --- | --- |
| **物忘れ・Reflect・sleep 統合・qmd 検索** | [`dmae-memory`](https://github.com/4yuying/dmae-memory) (`v0.3.1`) |
| **自然な人格・声の調整・5 行再アンカー** | [`muse-soul-kit`](https://github.com/4yuying/muse-soul-kit) (`v0.3.1`) |
| **CCv2/CCv3 キャラカードの変換** | [`muse-card-converter`](https://github.com/4yuying/muse-card-converter) (`v0.1.2`) |
| **控えめな朝昼夜リチュアル・Attention Gate** | [`muse-rituals`](https://github.com/4yuying/muse-rituals) (`v0.2.1`) |
| **Work Pack（計画・整理・ブラウザ安全補強）** | [`muse-work-skills` (Work Pack)](https://github.com/4yuying/muse-work-skills#work-pack-planning-files--safe-browsing) (`v0.1.2`) |
| **Learn Pack（学習ガイド・出題設計・SVG カード）** | [`muse-work-skills` (Learn Pack)](https://github.com/4yuying/muse-work-skills#learn-pack-tutoring-exams--visual-cards) (`v0.1.2`) |
| **20 問診断 ＋ LongMemEval 追加 5 問** | [`muse-partner-eval`](https://github.com/4yuying/muse-partner-eval) (`v0.3.0`) |

---

## 安全なインストール手順（`v0.3.1`）

スクリプトは自動実行されません（[`ecosystem-manifest.json`](./ecosystem-manifest.json) 参照）。

1. **読み取り専用で確認 & dry-run**:
   ```bash
   git clone --branch v0.3.1 --depth 1 https://github.com/4yuying/muse-partner-hub.git
   node muse-partner-hub/scripts/install-dry-run.mjs
   ```
   `--module dmae-memory` で単一モジュールのみ確認できます（ファイル書き込みなし）。
2. **バックアップ**: 既存の `SOUL.md` / `MEMORY.md` / 同名スキルをバックアップ。
3. **差分確認**してから、4. **承認**し、5. **適用**。

### 検証ツール
```bash
node scripts/audit-skills.mjs
node scripts/check-manifests.mjs
```

## 免責事項
本プロジェクトは非公式であり、Meta とは提携・承認・サポート関係にありません。Muse は Meta の製品です。

## ライセンス
MIT
