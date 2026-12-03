import { Router } from "express";
import { SERVER_RUNNING } from "../../constants/messages.js";

const router = Router();

// GET / — original health check route.
router.get("/", (request, response) => {
    return response.send(SERVER_RUNNING);
});

export default router;
