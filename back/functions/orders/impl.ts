import { getConfig } from '../../src/config';
import { getPool } from '../../src/db';

export async function listOrders() {
  const cfg = getConfig();
  if (cfg.NODE_ENV === 'local-mock') {
    return [{ id: 'ord-001', total: 39.98 }];
  }
  const pool = await getPool();
  const res = await pool.request().query('SELECT id, total, date FROM Orders');
  return res.recordset;
}

export async function createOrder(data: any) {
  const cfg = getConfig();
  if (cfg.NODE_ENV === 'local-mock') {
    return { id: 'ord-mock', ...data };
  }
  const pool = await getPool();
  await pool.request()
    .input('id', data.id)
    .input('total', data.total)
    .input('date', data.date)
    .query('INSERT INTO Orders (id, total, date) VALUES (@id, @total, @date)');
  return data;
}
