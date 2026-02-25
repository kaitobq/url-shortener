# Architecture: System Design

## Overview

```
[ブラウザ] → [Vinext App (Workers)]
                ├── / (トップ: URL入力フォーム)
                ├── /dashboard (統計一覧)
                ├── /api/shorten (POST: URL短縮API)
                ├── /api/stats/[code] (GET: 統計取得API)
                ├── /[code] (リダイレクト + Workflow起動)
                └── Workflow: ClickAnalytics
                      step1: UAパース・メタデータ収集
                      step2: D1にアクセスログ保存
                      step3: KVのクリック数カウンタ更新
```

## Cloudflare サービスの使い分け

### KV (Key-Value Store)
- **用途**: 短縮コード → 元 URL のマッピング、クリック数カウンタ
- **理由**: 低レイテンシの読み取りが必要（リダイレクト時）。結果整合性で十分。

### D1 (SQLite Database)
- **用途**: アクセスログの永続化
- **理由**: 構造化データの保存・クエリが必要（時系列ログ、フィルタリング）。

### Workflows
- **用途**: クリック時のアクセス解析を非同期処理
- **理由**: リダイレクトのレスポンスタイムに影響を与えずにログ記録を行う。Workflow のリトライ機構により信頼性を確保。

## ディレクトリ構成

```
url-shortener/
├── package.json
├── vite.config.ts
├── wrangler.jsonc
├── worker/
│   └── index.ts          # Workers エントリポイント (Workflow export含む)
├── app/
│   ├── layout.tsx        # ルートレイアウト
│   ├── page.tsx          # トップページ (URL入力フォーム)
│   ├── dashboard/
│   │   └── page.tsx      # 統計ダッシュボード
│   ├── [code]/
│   │   └── route.ts      # リダイレクト処理 (GET)
│   └── api/
│       ├── shorten/
│       │   └── route.ts  # URL短縮API (POST)
│       └── stats/
│           └── [code]/
│               └── route.ts  # 統計取得API (GET)
├── src/
│   └── workflow.ts       # ClickAnalytics Workflow定義
├── env.d.ts              # Env型定義
└── schema.sql            # D1スキーマ
```

**Note**: Vinext は `app/` ディレクトリを自動検出するため、`src/app/` ではなく `app/` を使用。

## Design Decisions
- **ランダムコード生成**: crypto.getRandomValues + Base62 エンコードで 6 文字コード生成（nanoid 不要）
- **スタイリング**: インライン CSS（外部ライブラリ不要でシンプル）
- **Workflow binding**: wrangler.jsonc で `CLICK_ANALYTICS` としてバインド
