import { listOrders, createOrder } from '../functions/orders/impl';
import * as cfg from '../src/config';

describe('orders impl (local-mock)', () => {
  beforeAll(() => {
    jest.spyOn(cfg, 'getConfig').mockImplementation(() => ({ NODE_ENV: 'local-mock' } as any));
  });
  afterAll(() => { jest.restoreAllMocks(); });

  test('listOrders returns array', async () => {
    const rows = await listOrders();
    expect(Array.isArray(rows)).toBe(true);
  });

  test('createOrder returns created object', async () => {
    const payload = { id: 'o-test', total: 10.5, date: '2026-01-01' };
    const res = await createOrder(payload as any);
    expect(res).toMatchObject(payload);
  });
});
