# Setup: ローカル開発環境

## Prerequisites
- Node.js 20+
- npm

## Quick Start

```bash
# 依存関係インストール
npm install

# D1 ローカル DB にスキーマ適用
npx wrangler d1 execute url-shortener-db --local --file=schema.sql

# 開発サーバー起動
npx vinext dev
```

## 検証手順

1. http://localhost:5173 にアクセス
2. URL を入力して短縮
3. 短縮 URL にアクセスしてリダイレクト確認
4. /dashboard でクリック数・ログ確認

## デプロイ

```bash
# リモート D1 にスキーマ適用
npx wrangler d1 execute url-shortener-db --file=schema.sql

# デプロイ
npx vinext deploy
```
