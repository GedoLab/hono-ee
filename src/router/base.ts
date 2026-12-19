import { Hono } from 'hono';

const baseRouter = new Hono();

baseRouter.get('/', async (c) => {
    return c.text('Hello Hono!');
});

baseRouter.get('/healthz', async (c) => {
    return c.json({ status: 'ok' });
});

export default baseRouter;
