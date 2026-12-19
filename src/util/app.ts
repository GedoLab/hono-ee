import type { ServerType } from '@hono/node-server';

export function gracefulShutdown(server: ServerType) {
    let shutting = false;

    const shutdown = () => {
        if (shutting) return;
        shutting = true;

        server.close((err) => {
            if (err) {
                console.error(err);
                process.exitCode = 1;
            }
        });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
}
