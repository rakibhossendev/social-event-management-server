import { Router } from "express";
import healthRoutes from "../modules/health/health.routes.js";
import eventRoutes from "../modules/events/event.routes.js";
import joinedEventRoutes from "../modules/joined-events/joinedEvent.routes.js";

// Aggregates every module router.
// All paths stay exactly where they were in the original `index.js`
// (no `/api` prefix), so the frontend needs no changes.
const routes = Router();

routes.use("/", healthRoutes);
routes.use("/", eventRoutes);
routes.use("/", joinedEventRoutes);

export default routes;
