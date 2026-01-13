-- 001_create_products_orders_down.sql
-- rollback script for 001_create_products_orders.sql

-- 注意: ダウンスクリプトはデータ損失を伴います。CI での自動実行は慎重に。

IF OBJECT_ID('dbo.ProductTags', 'U') IS NOT NULL
  DROP TABLE dbo.ProductTags;

IF OBJECT_ID('dbo.CartItems', 'U') IS NOT NULL
  DROP TABLE dbo.CartItems;

IF OBJECT_ID('dbo.OrderItems', 'U') IS NOT NULL
  DROP TABLE dbo.OrderItems;

IF OBJECT_ID('dbo.Orders', 'U') IS NOT NULL
  DROP TABLE dbo.Orders;

IF OBJECT_ID('dbo.Products', 'U') IS NOT NULL
  DROP TABLE dbo.Products;
