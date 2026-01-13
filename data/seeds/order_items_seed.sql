-- order_items_seed.sql
-- サンプル注文アイテム（idempotent）

IF NOT EXISTS (SELECT 1 FROM OrderItems WHERE id = 'oi-001')
BEGIN
  INSERT INTO OrderItems (id, order_id, product_id, quantity, unit_price)
  VALUES ('oi-001', 'ord-001', 'prod-001', 2, 9.99);
END

IF NOT EXISTS (SELECT 1 FROM OrderItems WHERE id = 'oi-002')
BEGIN
  INSERT INTO OrderItems (id, order_id, product_id, quantity, unit_price)
  VALUES ('oi-002', 'ord-002', 'prod-005', 1, 29.99);
END
