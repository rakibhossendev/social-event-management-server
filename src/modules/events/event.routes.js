import { Router } from "express";
import { verifyJWTToken } from "../../middlewares/verifyJWTToken.js";
import * as eventController from "./event.controller.js";

const router = Router();

// All post api
router.post("/add-event", verifyJWTToken, eventController.addEvent);

// GET APIS
router.get("/recent-event", eventController.getRecentEvents);
router.get("/all-events", eventController.getAllEvents);
router.get("/event/:id", verifyJWTToken, eventController.getEventById);
router.get("/my-events/:email", verifyJWTToken, eventController.getMyEvents);

// Patch
router.patch("/edit-event/:id", verifyJWTToken, eventController.editEvent);

// Delete Event api
router.delete("/delete-event/:id", verifyJWTToken, eventController.deleteEvent);

export default router;
