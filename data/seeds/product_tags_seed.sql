-- product_tags_seed.sql
-- Products のタグを分離して挿入するサンプル

INSERT INTO ProductTags (id, product_id, tag)
VALUES
('pt-001', 'prod-001', 'demo'),
('pt-002', 'prod-001', 'new'),
('pt-003', 'prod-002', 'demo'),
('pt-004', 'prod-003', 'clearance');

IF NOT EXISTS (SELECT 1 FROM ProductTags WHERE id = 'pt-001')
BEGIN
	INSERT INTO ProductTags (id, product_id, tag) VALUES ('pt-001', 'prod-001', 'demo');
END
IF NOT EXISTS (SELECT 1 FROM ProductTags WHERE id = 'pt-002')
BEGIN
	INSERT INTO ProductTags (id, product_id, tag) VALUES ('pt-002', 'prod-001', 'new');
END
IF NOT EXISTS (SELECT 1 FROM ProductTags WHERE id = 'pt-003')
BEGIN
	INSERT INTO ProductTags (id, product_id, tag) VALUES ('pt-003', 'prod-002', 'demo');
END
IF NOT EXISTS (SELECT 1 FROM ProductTags WHERE id = 'pt-004')
BEGIN
	INSERT INTO ProductTags (id, product_id, tag) VALUES ('pt-004', 'prod-003', 'clearance');
END
