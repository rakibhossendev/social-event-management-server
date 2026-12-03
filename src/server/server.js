import { env } from "../config/env.config.js";
import { closeMongoDB } from "../config/db.config.js";

// Starts the HTTP server and wires graceful shutdown
// (closes the server + the MongoDB connection on SIGINT/SIGTERM).
export const startServer = (app) => {
    const server = app.listen(env.PORT, () => {
        console.log(`Express server is running on port ${env.PORT}`);
    });

    const shutdown = (signal) => {
        console.log(`${signal} received, shutting down gracefully`);
        server.close(async () => {
            await closeMongoDB();
            process.exit(0);
        });
    };

    process.once("SIGINT", () => shutdown("SIGINT"));
    process.once("SIGTERM", () => shutdown("SIGTERM"));

    return server;
};

export default startServer;
