-- products_more_seed.sql
-- 追加のサンプル製品データ

INSERT INTO Products (id, name, description, image_path, status, price, details)
VALUES
('prod-004', 'Sample Product D', '説明 D', NULL, 'available', 29.99, '詳細 D'),
('prod-005', 'Sample Product E', '説明 E', NULL, 'available', 39.99, '詳細 E'),
('prod-006', 'Sample Product F', '説明 F', NULL, 'coming-soon', 24.99, '詳細 F');

IF NOT EXISTS (SELECT 1 FROM Products WHERE id = 'prod-004')
BEGIN
	INSERT INTO Products (id, name, description, image_path, status, price, details) VALUES ('prod-004', 'Sample Product D', '説明 D', NULL, 'available', 29.99, '詳細 D');
END
IF NOT EXISTS (SELECT 1 FROM Products WHERE id = 'prod-005')
BEGIN
	INSERT INTO Products (id, name, description, image_path, status, price, details) VALUES ('prod-005', 'Sample Product E', '説明 E', NULL, 'available', 39.99, '詳細 E');
END
IF NOT EXISTS (SELECT 1 FROM Products WHERE id = 'prod-006')
BEGIN
	INSERT INTO Products (id, name, description, image_path, status, price, details) VALUES ('prod-006', 'Sample Product F', '説明 F', NULL, 'coming-soon', 24.99, '詳細 F');
END
