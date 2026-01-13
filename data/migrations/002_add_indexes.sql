-- 002_add_indexes.sql
-- Add indexes to improve query performance

-- Products: name (for LIKE / search), status (filter), price (range queries)
CREATE INDEX IX_Products_Name ON Products(name);
CREATE INDEX IX_Products_Status ON Products(status);
CREATE INDEX IX_Products_Price ON Products(price);

-- ProductTags: tag -> product lookup
CREATE INDEX IX_ProductTags_Tag ON ProductTags(tag);
CREATE INDEX IX_ProductTags_ProductId ON ProductTags(product_id);

-- Orders: date
CREATE INDEX IX_Orders_Date ON Orders(date);

-- OrderItems: order lookup
CREATE INDEX IX_OrderItems_OrderId ON OrderItems(order_id);
