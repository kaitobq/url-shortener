# Implementation Plan

## Current Phase
- 2026-02-25: プロジェクト初期化 + harness docs セットアップ

## Steps

### Step 1: プロジェクト初期化
- `package.json` 作成（vinext, vite, react, react-dom 等）
- `vite.config.ts` 設定（vinext + cloudflare plugin）
- `wrangler.jsonc` 設定（KV, D1, Workflows バインディング）
- `env.d.ts` で Env 型定義
- `schema.sql` で D1 スキーマ定義

### Step 2: Workflow 定義
- `src/workflow.ts` に `ClickAnalyticsWorkflow` を実装
- step1: メタデータ整形
- step2: D1 INSERT
- step3: KV カウンタ更新

### Step 3: Worker エントリポイント
- `worker/index.ts` で Workflow class を re-export
- Vinext ハンドラへのデリゲート

### Step 4: API Routes
- `POST /api/shorten`: ランダムコード生成 → KV 保存
- `GET /[code]`: KV 取得 → Workflow 起動 → 302 リダイレクト
- `GET /api/stats/[code]`: D1 + KV から統計取得

### Step 5: フロントエンド
- ルートレイアウト (`app/layout.tsx`)
- トップページ (`app/page.tsx`): URL 入力フォーム
- ダッシュボード (`app/dashboard/page.tsx`): 統計一覧

### Step 6: 検証
- `npm install` → `npx vinext dev`
- D1 スキーマ適用
- E2E フロー確認

## Acceptance Gates
- Gate A: URL 短縮 → リダイレクト → ログ記録の一連フローが動作
- Gate B: ダッシュボードでクリック数・ログが確認可能
- Gate C: ローカル開発環境で完結して検証可能
