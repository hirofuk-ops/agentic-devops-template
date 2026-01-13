require('ts-node').register({ transpileOnly: true });
const express = require('express');
const bodyParser = require('body-parser');
const products = require('../functions/products/impl');
const orders = require('../functions/orders/impl');

const app = express();
app.use(bodyParser.json());

app.get('/api/products', async (req, res) => {
  try {
    const rows = await products.listProducts();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: String(err && err.message ? err.message : err) });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const created = await products.createProduct(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: String(err && err.message ? err.message : err) });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const rows = await orders.listOrders();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: String(err && err.message ? err.message : err) });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const created = await orders.createOrder(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: String(err && err.message ? err.message : err) });
  }
});

const port = process.env.MOCK_PORT ? parseInt(process.env.MOCK_PORT, 10) : 4000;
app.listen(port, () => {
  console.log(`Local mock API running on http://localhost:${port}`);
});

module.exports = app;
