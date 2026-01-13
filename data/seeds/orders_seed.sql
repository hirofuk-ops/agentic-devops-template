-- orders_seed.sql
-- サンプル注文データ（idempotent）

IF NOT EXISTS (SELECT 1 FROM Orders WHERE id = 'ord-001')
BEGIN
  INSERT INTO Orders (id, total, date, card_last_four, user_id)
  VALUES ('ord-001', 39.98, '2026-01-01T10:00:00', '4242', 'user-001');
END

IF NOT EXISTS (SELECT 1 FROM Orders WHERE id = 'ord-002')
BEGIN
  INSERT INTO Orders (id, total, date, card_last_four, user_id)
  VALUES ('ord-002', 29.99, '2026-01-02T14:30:00', '1111', 'user-002');
END
