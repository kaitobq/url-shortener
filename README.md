# URL Shortener

Vinext + Cloudflare Workers で構築する URL 短縮サービス。

## Features
- URL 短縮 API
- 短縮 URL リダイレクト + Cloudflare Workflows による非同期アクセス解析
- 統計ダッシュボード（クリック数・アクセスログ一覧）

## Tech Stack
- **Framework**: [Vinext](https://github.com/cloudflare/vinext) (Next.js API on Vite)
- **Runtime**: Cloudflare Workers
- **Storage**: Cloudflare KV + D1
- **Async Processing**: Cloudflare Workflows

## Getting Started

```bash
npm install
npx wrangler d1 execute url-shortener-db --local --file=schema.sql
npx vinext dev
```

詳細は [docs/operations/setup.md](docs/operations/setup.md) を参照。
