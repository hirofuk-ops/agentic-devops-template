import { listProducts, createProduct } from './impl';

const httpTrigger = async function (context: any, req: any): Promise<void> {
  const method = req.method.toUpperCase();
  try {
    if (method === 'GET') {
      const rows = await listProducts();
      context.res = { status: 200, body: rows };
      return;
    }
    if (method === 'POST') {
      const body = req.body;
      if (!body || !body.id || !body.name || typeof body.price !== 'number') {
        context.res = { status: 400, body: 'Invalid product payload' };
        return;
      }
      const created = await createProduct(body);
      context.res = { status: 201, body: created };
      return;
    }
    context.res = { status: 405, body: 'Method Not Allowed' };
  } catch (err: any) {
    context.log.error('products handler error', err);
    context.res = { status: 500, body: { error: String(err.message || err) } };
  }
};

export default httpTrigger;
