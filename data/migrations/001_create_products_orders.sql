-- 001_create_products_orders.sql
-- 初期スキーマ: Products, Orders, OrderItems, CartItems

CREATE TABLE Products (
  id NVARCHAR(50) PRIMARY KEY,
  name NVARCHAR(200) NOT NULL,
  description NVARCHAR(MAX) NULL,
  image_path NVARCHAR(500) NULL,
  status NVARCHAR(50) NOT NULL,
  tags NVARCHAR(500) NULL,
  price DECIMAL(12,2) NOT NULL,
  details NVARCHAR(MAX) NULL,
  created_at DATETIME2 DEFAULT SYSUTCDATETIME(),
  updated_at DATETIME2 NULL
);
-- tags カラムは正規化のため削除しました（ProductTags テーブルを利用）

CREATE TABLE Orders (
  id NVARCHAR(50) PRIMARY KEY,
  total DECIMAL(12,2) NOT NULL,
  date DATETIME2 NOT NULL,
  card_last_four NVARCHAR(4) NULL,
  user_id NVARCHAR(50) NULL
);

CREATE TABLE OrderItems (
  id NVARCHAR(50) PRIMARY KEY,
  order_id NVARCHAR(50) NOT NULL,
  product_id NVARCHAR(50) NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(12,2) NOT NULL,
  CONSTRAINT FK_OrderItems_Orders FOREIGN KEY (order_id) REFERENCES Orders(id),
  CONSTRAINT FK_OrderItems_Products FOREIGN KEY (product_id) REFERENCES Products(id)
);

CREATE TABLE CartItems (
  id NVARCHAR(50) PRIMARY KEY,
  product_id NVARCHAR(50) NOT NULL,
  quantity INT NOT NULL,
  session_id NVARCHAR(200) NOT NULL,
  created_at DATETIME2 DEFAULT SYSUTCDATETIME(),
  CONSTRAINT FK_CartItems_Products FOREIGN KEY (product_id) REFERENCES Products(id)
);

CREATE INDEX IX_Products_Status ON Products(status);
CREATE INDEX IX_Orders_Date ON Orders(date);

-- ProductTags: 正規化されたタグ管理
CREATE TABLE ProductTags (
  id NVARCHAR(50) PRIMARY KEY,
  product_id NVARCHAR(50) NOT NULL,
  tag NVARCHAR(100) NOT NULL,
  CONSTRAINT FK_ProductTags_Products FOREIGN KEY (product_id) REFERENCES Products(id)
);

CREATE INDEX IX_ProductTags_ProductId ON ProductTags(product_id);
