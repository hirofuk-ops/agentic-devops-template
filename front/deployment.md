# Frontend Deployment

このファイルはフロントエンドのデプロイ手順とローカル確認手順を記録します。

## ローカル動作確認手順

1. バックエンドFunctionsなしでの動作確認
   - `pnpm install`
   - `pnpm run dev`
   - ブラウザで `http://localhost:5173` を開き、UIが表示されることを確認する

2. バックエンドFunctionsあり（ただしDBはスタブ）での動作確認
   - バックエンドをローカルで起動（`back` フォルダ内の local-mock-server を使用）
   - `pnpm run dev` を実行
   - UI から API 呼び出しが成功することを確認する

3. バックエンドFunctionsあり（実DB接続）での動作確認
   - 必要な環境変数を設定し、バックエンドを実DB接続で起動
   - `pnpm run dev` を実行し、エンドツーエンドのフローを確認する

## CI/CD

- GitHub Actions で `frontend` ワークフローが `pnpm install` して `pnpm run typecheck` と `pnpm run lint` を実行するように設定されています。

## 変更履歴

- 2026-01-14: 初期作成
