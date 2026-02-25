# Reference: Harness Engineering

## Source
- OpenAI, "Harnessing engineering agents" (published 2026-02-11)
  https://openai.com/index/harness-engineering/

## Notes for This Repo
- `AGENTS.md` は詳細を詰め込む場所ではなく、必要ドキュメントへの導線として使う。
- 実行ルールや設計詳細は `docs/` に分離し、更新単位を小さく保つ。
- 仕様、設計、運用を分離すると、エージェント実行時の文脈選択が安定する。
- 「何を変えないか（non-goals）」を明記し、実装のブレを抑える。

## Applied Decisions
- `AGENTS.md` は repo 概要 + docs index のみを保持
- 仕様正本を `docs/spec/` に置く
- 構成・実装方針を `docs/architecture/` と `docs/plans/` に分ける
- 運用手順を `docs/operations/` に分離
