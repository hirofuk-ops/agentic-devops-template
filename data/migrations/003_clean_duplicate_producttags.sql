-- 003_clean_duplicate_producttags.sql
-- Remove duplicate ProductTags rows while keeping one canonical row per (product_id, tag)
-- This script must be run BEFORE applying the UNIQUE constraint migration (003_add_producttags_unique.sql)

;WITH Dups AS (
  SELECT
    id,
    product_id,
    tag,
    ROW_NUMBER() OVER (PARTITION BY product_id, tag ORDER BY id) AS rn
  FROM ProductTags
)
DELETE FROM ProductTags
WHERE id IN (SELECT id FROM Dups WHERE rn > 1);

-- Optionally, report how many remain
SELECT product_id, tag, COUNT(*) AS cnt FROM ProductTags GROUP BY product_id, tag HAVING COUNT(*) > 1;
