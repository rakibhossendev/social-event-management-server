import express from "express";
import cors from "cors";
import { corsOptions } from "../config/cors.config.js";
import routes from "./routes.js";
import { notFound } from "../middlewares/notFound.js";
import { errorHandler } from "../middlewares/errorHandler.js";

// Builds the Express application (no listening side effect), which keeps
// the app importable by tests and by the server bootstrap.
export const createExpressApp = () => {
    const app = express();

    app.use(cors(corsOptions));
    app.use(express.json());

    app.use(routes);
    app.use(notFound);
    app.use(errorHandler);

    return app;
};

export default createExpressApp;
