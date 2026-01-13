# フロントエンド CI 更新履歴

日付: 2026-01-14

変更点:
- `.github/workflows/front-tests.yml` を pnpm 対応に更新し、ワークフロー名を `Frontend CI` に変更
- `front/deployment.md` を追加してデプロイとローカル確認手順を記録

理由:
- `front/package.json` がプロジェクトで `pnpm` を使用する前提となっているため、CI で `pnpm` を利用するように更新
- 型チェックだけでなく、リントも CI で実行してコード品質を早期に検出するため

検証手順:
1. ワークフローファイルの変更が適用されることを GitHub Actions 上で確認
2. ローカルで `pnpm install` -> `pnpm run typecheck` -> `pnpm run lint` を実行し、エラーが出ないことを確認

備考:
- `pnpm` のバージョンは `pnpm/action-setup@v2` で固定している。必要に応じてバージョンを上げる。
- 追加の CI ステップ（`pnpm run build`, `pnpm run test`）は今後の検討課題
