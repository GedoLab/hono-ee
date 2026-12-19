import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import baseRouter from './router/base.js';
import userRouter from './router/user.js';
import { gracefulShutdown } from './util/app.js';

const app = new Hono();
app.route('/', baseRouter);
app.route('/', userRouter);

const server = serve(
    {
        fetch: app.fetch,
        port: 3010,
    },
    (info) => {
        console.log(`app listening on http://localhost:${info.port}`);
    },
);

gracefulShutdown(server);
