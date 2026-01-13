# 2026-01-14: Frontend CI workflow update

実施内容:
- `.github/workflows/front-tests.yml` を更新し、CIでの `typecheck`, `lint`, `build` を実行するように変更しました。
- `pnpm run optimize` とフロントエンドテスト（存在する場合）の実行を追加しました（失敗しても全体を失敗させない設定）。

理由:
- 実装品質を確保するため、型チェック・リンティング・ビルドをCIで必須にしました。

今後の対応:
- 必要であれば `front/package.json` に `test` スクリプトを追加してください。
- CIのキャッシュや繰り返しリソースの最適化を検討してください。
