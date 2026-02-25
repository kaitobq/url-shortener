# Project Overview

## Purpose
- Vinext と Cloudflare Workflows を組み合わせた学習用 Web アプリとして、URL 短縮サービスを構築する。
- 短縮 URL クリック時に Workflow でアクセス解析をバックグラウンド処理し、ダッシュボードで統計を確認できるようにする。

## Non-goals
- 本番運用を想定したスケーラビリティ・セキュリティ対策
- ユーザー認証・アカウント管理
- カスタムドメインでの短縮 URL 提供
- UI フレームワーク (Tailwind 等) の導入（インライン CSS で十分）

## Scope
- URL 短縮 API (POST /api/shorten)
- 短縮 URL リダイレクト + Workflow によるアクセスログ記録
- 統計ダッシュボード（クリック数・アクセスログ一覧）

## Success Criteria
- トップページから URL を短縮し、短縮 URL でリダイレクトできる
- リダイレクト時に Workflow が起動し、D1 にアクセスログが保存される
- ダッシュボードでクリック数とアクセスログが確認できる
- `npx vinext dev` でローカル開発が完結する
