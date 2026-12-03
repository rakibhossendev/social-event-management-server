import { connectToMongoDB } from "./src/config/db.config.js";
import { createExpressApp } from "./src/app/app.js";
import { startServer } from "./src/server/server.js";

// Boot sequence: environment variables are loaded by
// src/config/env.config.js (imported transitively through db.config.js).
await connectToMongoDB();

const app = createExpressApp();

startServer(app);

// Kept for backwards compatibility with anything importing this entry file.
export { connectToMongoDB };
export default app;
