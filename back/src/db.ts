import sql from 'mssql';
import { getConfig } from './config';

let pool: sql.ConnectionPool | null = null;

async function wait(ms: number) { return new Promise(res => setTimeout(res, ms)); }

export async function getPool(): Promise<sql.ConnectionPool> {
  const cfg = getConfig();
  if (cfg.NODE_ENV === 'local-mock') {
    throw new Error('DB pool not available in local-mock mode');
  }
  if (pool && pool.connected) return pool;

  const connStr = cfg.DB_CONN;
  if (!connStr) throw new Error('DB_CONN is not configured');

  const maxAttempts = 3;
  let attempt = 0;
  while (attempt < maxAttempts) {
    try {
      attempt++;
      pool = await sql.connect(connStr);
      if (pool && pool.connected) return pool;
    } catch (err: any) {
      console.error(`DB connect attempt ${attempt} failed:`, err?.message || err);
      if (attempt >= maxAttempts) {
        throw new Error(`Failed to connect to DB after ${attempt} attempts: ${err}`);
      }
      const backoff = 500 * attempt;
      await wait(backoff);
    }
  }
  throw new Error('Unable to obtain DB pool');
}

export async function closePool() {
  if (pool) {
    try { await pool.close(); } catch (err) { console.error('Error closing DB pool', err); }
    pool = null;
  }
}
