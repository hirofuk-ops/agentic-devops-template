import { getConfig } from '../../src/config';
import { getPool } from '../../src/db';

export async function listProducts() {
  const cfg = getConfig();
  if (cfg.NODE_ENV === 'local-mock') {
    return [{ id: 'prod-001', name: 'Mock A', price: 9.99 }];
  }
  const pool = await getPool();
  const res = await pool.request().query('SELECT id, name, price FROM Products');
  return res.recordset;
}

export async function createProduct(data: any) {
  const cfg = getConfig();
  if (cfg.NODE_ENV === 'local-mock') {
    return { id: 'prod-mock', ...data };
  }
  const pool = await getPool();
  await pool.request()
    .input('id', data.id)
    .input('name', data.name)
    .input('price', data.price)
    .query('INSERT INTO Products (id, name, price) VALUES (@id, @name, @price)');
  return data;
}
