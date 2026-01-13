import express from 'express';
import bodyParser from 'body-parser';
import { listProducts, createProduct } from '../functions/products/impl';
import { listOrders, createOrder } from '../functions/orders/impl';

const app = express();
app.use(bodyParser.json());

app.get('/api/products', async (req, res) => {
  try {
    const rows = await listProducts();
    res.json(rows);
  } catch (err: any) {
    res.status(500).json({ error: String(err.message || err) });
  }
});

app.post('/api/products', async (req, res) => {
  try {
    const created = await createProduct(req.body);
    res.status(201).json(created);
  } catch (err: any) {
    res.status(500).json({ error: String(err.message || err) });
  }
});

app.get('/api/orders', async (req, res) => {
  try {
    const rows = await listOrders();
    res.json(rows);
  } catch (err: any) {
    res.status(500).json({ error: String(err.message || err) });
  }
});

app.post('/api/orders', async (req, res) => {
  try {
    const created = await createOrder(req.body);
    res.status(201).json(created);
  } catch (err: any) {
    res.status(500).json({ error: String(err.message || err) });
  }
});

const port = process.env.MOCK_PORT ? parseInt(process.env.MOCK_PORT, 10) : 4000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Local mock API running on http://localhost:${port}`);
});

export default app;
