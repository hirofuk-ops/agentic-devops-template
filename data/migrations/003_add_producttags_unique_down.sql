-- 003_add_producttags_unique_down.sql
-- rollback for unique constraint

IF EXISTS (SELECT 1 FROM sys.objects WHERE name = 'UQ_ProductTags_ProductId_Tag' AND type = 'UQ')
BEGIN
  ALTER TABLE ProductTags DROP CONSTRAINT UQ_ProductTags_ProductId_Tag;
END
