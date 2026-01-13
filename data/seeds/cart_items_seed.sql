-- cart_items_seed.sql
-- サンプルカートアイテム（idempotent）

IF NOT EXISTS (SELECT 1 FROM CartItems WHERE id = 'ci-001')
BEGIN
  INSERT INTO CartItems (id, product_id, quantity, session_id)
  VALUES ('ci-001', 'prod-004', 1, 'session-abc');
END

IF NOT EXISTS (SELECT 1 FROM CartItems WHERE id = 'ci-002')
BEGIN
  INSERT INTO CartItems (id, product_id, quantity, session_id)
  VALUES ('ci-002', 'prod-001', 3, 'session-xyz');
END
