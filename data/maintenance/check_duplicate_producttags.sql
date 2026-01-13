-- check_duplicate_producttags.sql
-- 重複する (product_id, tag) を検出する

SELECT product_id, tag, COUNT(*) AS cnt
FROM ProductTags
GROUP BY product_id, tag
HAVING COUNT(*) > 1;
