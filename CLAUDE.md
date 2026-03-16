# Health Tracker

脳科学・行動経済学に基づく習慣形成トラッカー。

## 起動方法

```bash
cd workspace/projects/health-tracker
npm run dev
# http://localhost:3000
```

## ファイル構成

- `data/config.json` - ユーザー設定（身長、目標体重、現Phase）
- `data/habits.json` - Phase別トレーニングメニュー定義
- `data/log/YYYYMM_health.jsonl` - 日次ログ（append-only）
- `src/lib/` - コアロジック（analytics, logger, nudge, phase-manager）
- `src/components/` - UIコンポーネント
- `src/app/api/` - API Routes（status, checkin, history, weight）
- `src/app/page.tsx` - ダッシュボード
- `health_journal.md` - コンテキストブリッジ（会話間引き継ぎ用、必ず読む）

## API

- `GET /api/status` - 全ステータス（streak, phase, menu, weight trend, heatmap等）
- `POST /api/checkin` - チェックイン（complete/minimum/skip）
- `GET /api/history?days=N` - 日次ログ取得
- `GET /api/weight?days=N` - 体重トレンド取得

## Phase

1. 種まき（Week 1-2）: ダンベルカール5回のみ
2. 発芽（Week 3-4）: カール + 腹筋ローラー膝コロ3回
3. 成長（Month 2-3）: A/B分割ローテーション
4. 定着（Month 4+）: 重量漸増

## 行動経済学フィーチャー

- Streak表示（損失回避）
- 最低ラインボタン（Tiny Habits）
- ナッジメッセージ（可変比率強化）
- GitHub風ヒートマップ（即時報酬）
- Phase自動進行提案（実施率80%以上で2週間）
