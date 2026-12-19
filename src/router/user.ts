import { Hono } from 'hono';

const userRouter = new Hono();

userRouter.get('/user/:nickname', async (c) => {
    return c.json({ nickname: c.req.param('nickname') });
});

export default userRouter;
