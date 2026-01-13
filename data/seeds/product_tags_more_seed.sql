-- product_tags_more_seed.sql
-- 追加のタグデータ

INSERT INTO ProductTags (id, product_id, tag)
VALUES
('pt-005', 'prod-004', 'summer'),
('pt-006', 'prod-004', 'popular'),
('pt-007', 'prod-005', 'premium'),
('pt-008', 'prod-006', 'preorder');

IF NOT EXISTS (SELECT 1 FROM ProductTags WHERE id = 'pt-005')
BEGIN
	INSERT INTO ProductTags (id, product_id, tag) VALUES ('pt-005', 'prod-004', 'summer');
END
IF NOT EXISTS (SELECT 1 FROM ProductTags WHERE id = 'pt-006')
BEGIN
	INSERT INTO ProductTags (id, product_id, tag) VALUES ('pt-006', 'prod-004', 'popular');
END
IF NOT EXISTS (SELECT 1 FROM ProductTags WHERE id = 'pt-007')
BEGIN
	INSERT INTO ProductTags (id, product_id, tag) VALUES ('pt-007', 'prod-005', 'premium');
END
IF NOT EXISTS (SELECT 1 FROM ProductTags WHERE id = 'pt-008')
BEGIN
	INSERT INTO ProductTags (id, product_id, tag) VALUES ('pt-008', 'prod-006', 'preorder');
END
