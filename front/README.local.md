# ローカル実行手順 (開発用)

このドキュメントは `/front` フロントエンドをローカルで起動するための手順です（Windows 環境）。

前提:
- Node.js と pnpm がインストールされていること

手順:
1. ルートで front に移動

```bash
cd front
```

2. 依存関係をインストール

```bash
pnpm install
```

3. 開発サーバーを起動

```bash
# pnpm が無ければ npm でも動きます
pnpm run dev
# または
npm run dev
```

4. ブラウザで http://localhost:5000 を開く

メモ:
- アプリは `localStorage` を利用して簡易的に `useKV` を実装しています。
- 注意: `index.html` から Google Fonts を外部ロードします（ネットワーク接続が必要）。
- 既存の `@github/spark` 依存は `src/local-spark` にマッピングされています。
