import { listProducts, createProduct } from '../functions/products/impl';
import * as cfg from '../src/config';

describe('products impl (local-mock)', () => {
  beforeAll(() => {
    jest.spyOn(cfg, 'getConfig').mockImplementation(() => ({ NODE_ENV: 'local-mock' } as any));
  });
  afterAll(() => { jest.restoreAllMocks(); });

  test('listProducts returns array', async () => {
    const rows = await listProducts();
    expect(Array.isArray(rows)).toBe(true);
  });

  test('createProduct returns created object', async () => {
    const payload = { id: 'p-test', name: 'T', price: 1.23 };
    const res = await createProduct(payload as any);
    expect(res).toMatchObject(payload);
  });
});
