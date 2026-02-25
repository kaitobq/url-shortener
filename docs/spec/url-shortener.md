# Specification: URL Shortener

## Goal
- ユーザーが長い URL を入力すると短縮コードを生成し、短縮 URL 経由でリダイレクトする。
- クリック時のアクセス情報を非同期で収集し、統計として閲覧可能にする。

## Functional Requirements

### 1. URL 短縮 (POST /api/shorten)
- リクエスト: `{ "url": "https://example.com/..." }`
- 6文字のランダムコードを生成（Base62: a-z, A-Z, 0-9）
- KV に `code → url` を保存
- KV に `clicks:code → 0` を初期化
- レスポンス: `{ "code": "abc123", "shortUrl": "https://<host>/abc123" }`

### 2. リダイレクト (GET /[code])
- KV から元 URL を取得
- 存在しない場合は 404
- Workflow `ClickAnalytics` を起動（非同期）
- 302 リダイレクトで元 URL に転送

### 3. アクセス解析 Workflow (ClickAnalytics)
- **step1**: メタデータ整形
  - User-Agent, country (cf-ipcountry), referer, timestamp
- **step2**: D1 に clicks テーブルへ INSERT
- **step3**: KV の `clicks:code` をインクリメント

### 4. 統計取得 (GET /api/stats/[code])
- KV からクリック数取得
- D1 からアクセスログ（直近100件）取得
- レスポンス: `{ "code": "...", "url": "...", "clickCount": N, "logs": [...] }`

### 5. フロントエンド
- **トップページ (/)**: URL 入力フォーム → 短縮 URL 表示（コピー機能付き）
- **ダッシュボード (/dashboard)**: 全短縮 URL のクリック数一覧 + 個別詳細ログ表示

## Data Schema

### KV
- `{code}` → 元 URL (string)
- `clicks:{code}` → クリック数 (string, number として扱う)

### D1: clicks テーブル
| Column     | Type    | Description          |
|------------|---------|----------------------|
| id         | INTEGER | PRIMARY KEY AUTOINCREMENT |
| code       | TEXT    | 短縮コード (NOT NULL) |
| clicked_at | TEXT    | ISO 8601 タイムスタンプ (NOT NULL) |
| user_agent | TEXT    | User-Agent ヘッダ    |
| country    | TEXT    | cf-ipcountry         |
| referer    | TEXT    | Referer ヘッダ       |

## Definition of Done
- URL 短縮 → リダイレクト → ログ記録の一連のフローが動作する
- ダッシュボードでクリック数とログが確認できる
- ローカル開発環境で完結して検証可能
