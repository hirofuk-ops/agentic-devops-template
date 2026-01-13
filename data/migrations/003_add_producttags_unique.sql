-- 003_add_producttags_unique.sql
-- Add UNIQUE constraint on (product_id, tag) to avoid duplicate tag rows

ALTER TABLE ProductTags
ADD CONSTRAINT UQ_ProductTags_ProductId_Tag UNIQUE (product_id, tag);
