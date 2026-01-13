-- products_seed.sql
-- 簡易サンプル製品データ（idempotent）

IF NOT EXISTS (SELECT 1 FROM Products WHERE id = 'prod-001')
BEGIN
	INSERT INTO Products (id, name, description, image_path, status, price, details)
	VALUES ('prod-001', 'Sample Product A', '説明 A', NULL, 'available', 9.99, '詳細 A');
END

IF NOT EXISTS (SELECT 1 FROM Products WHERE id = 'prod-002')
BEGIN
	INSERT INTO Products (id, name, description, image_path, status, price, details)
	VALUES ('prod-002', 'Sample Product B', '説明 B', NULL, 'coming-soon', 19.99, '詳細 B');
END

IF NOT EXISTS (SELECT 1 FROM Products WHERE id = 'prod-003')
BEGIN
	INSERT INTO Products (id, name, description, image_path, status, price, details)
	VALUES ('prod-003', 'Sample Product C', '説明 C', NULL, 'sold-out', 4.99, '詳細 C');
END
