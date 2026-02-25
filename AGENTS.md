# AGENTS.md

## このリポジトリは何か
- Vinext (Next.js on Vite) + Cloudflare Workers で構築する URL 短縮サービスです。
- 短縮 URL クリック時に Cloudflare Workflows でアクセス解析を非同期処理し、ダッシュボードで統計を確認できます。
- 学習目的のプロジェクトです。

## 技術スタック
- **Runtime**: Cloudflare Workers
- **Framework**: Vinext (Next.js API on Vite)
- **Storage**: Cloudflare KV (URL マッピング + カウンタ), Cloudflare D1 (アクセスログ)
- **Async Processing**: Cloudflare Workflows

## ドキュメント運用方針
- `AGENTS.md` は最小限の目次として維持し、詳細は `docs/` に書きます。
- 新規ドキュメントを追加したら、`docs/index.md` と本ファイルのインデックスを更新します。
- 実装判断は `docs/plans/` と `docs/architecture/` に記録します。

## Docs Index
- [docs/index.md](docs/index.md): ドキュメント全体の入口
- [docs/project-overview.md](docs/project-overview.md): 目的・非目的・成功条件
- [docs/spec/url-shortener.md](docs/spec/url-shortener.md): 要件仕様（正本）
- [docs/architecture/system-design.md](docs/architecture/system-design.md): アーキテクチャ設計
- [docs/plans/implementation-plan.md](docs/plans/implementation-plan.md): 実装計画
- [docs/operations/setup.md](docs/operations/setup.md): ローカルセットアップ手順
- [docs/references/harness-engineering.md](docs/references/harness-engineering.md): 参考記事メモ
