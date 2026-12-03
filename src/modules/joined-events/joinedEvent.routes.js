import { Router } from "express";
import { verifyJWTToken } from "../../middlewares/verifyJWTToken.js";
import * as joinedEventController from "./joinedEvent.controller.js";

const router = Router();

// Join event data
router.post("/join-event", verifyJWTToken, joinedEventController.joinEvent);

// joined events
router.get("/my-joined-event/:email", verifyJWTToken, joinedEventController.getMyJoinedEvents);

// Cancel Event
router.delete("/cancel-event/:id", verifyJWTToken, joinedEventController.cancelEvent);

export default router;
