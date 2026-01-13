# インフラ設計書

作成日: 2026-01-13

目的: 要件定義書に基づき、本システムを Azure 上で安全かつスケーラブルに稼働させるためのインフラ構成と Bicep ベースの実装計画を提示する。

対象サービス (推奨):
- Azure Static Web Apps (フロント静的配信 + EntraID 認証)
- Azure Functions (API 実装、Managed Identity で他リソースアクセス)
- Azure SQL Database (データ永続化)
- Azure Blob Storage (商品画像ストレージ、SAS 発行)
- Azure Key Vault (シークレット管理)
- Azure CDN (静的資産と Blob キャッシュ)
- Application Insights / Log Analytics (監視・ログ)

アーキテクチャ概要:

```mermaid
flowchart LR
  CDN[CDN / Static Web Apps] --> Front[Frontend SPA]
  Front -->|API calls| API[Azure Functions]
  API --> DB[Azure SQL Database]
  API --> Blob[Azure Blob Storage]
  API --> KV[Key Vault]
  API --> AI[Application Insights]
  API -->|Managed Identity| AD[EntraID]
  note right of API: Functions run under Managed Identity
```

ネットワークとセキュリティ:
- Static Web Apps をフロント配信に使用し、EntraID による認証を有効化する。
- Functions から Azure SQL / Blob / KeyVault へは Managed Identity を利用し、接続情報は Key Vault に格納する。
- Blob への直接公開は避け、SAS を短期で発行するための API を用意する。
- セキュリティルール: 最小権限の原則を適用、診断ログは Application Insights と Log Analytics に集中する。

可用性とスケーリング:
- Functions: Consumption もしくは Premium プランを検討（要求される同時処理とコールドスタートを考慮）。
- SQL: Business Critical レベル or Hyperscale を検討。読み取り負荷はレプリカ/キャッシュで対応。
- Blob + CDN で画像配信をキャッシュし、カタログ表示の負荷を軽減。

エラー処理とオペレーション:
- Functions 側で適切なリトライ／サーキットブレーカーを実装する。バックエンド失敗時は CDN キャッシュやデフォルトプレースホルダを返す。
- 障害時の復旧手順: 自動バックアップ（SQL）と Blob バックアップのポリシーを定義する。

Bicep 実装計画（概要タスク）:
- Module: network (if required), storage, sqlServer+db, functions, staticWebApp, keyVault, appInsights, cdn
- Task: create bicep modules for each resource, define outputs for connection strings and identities.
- Task: enable diagnostic settings and RBAC role assignment for Managed Identity.

チェックポイント（フェーズ1 完了基準）:
- Bicep モジュール草案が完成してレビュー済み。
- CI によるデプロイのサンプル（ステージング）でリソース作成が成功すること。
