import { ObjectId } from "mongodb";
import { requireCollection } from "../../helpers/collection.helper.js";
import { AppError } from "../../helpers/appError.js";
import { ADD_EVENT_COLLECTION } from "../../constants/collections.js";
import { FAILED_TO_ADD_EVENT } from "../../constants/messages.js";

const events = () => requireCollection(ADD_EVENT_COLLECTION);

// Inserts a new event.
export const insertEvent = async (eventData) => {
    const collection = events();
    try {
        return await collection.insertOne(eventData);
    } catch (error) {
        console.error("Add Event Error:", error);
        throw new AppError(500, FAILED_TO_ADD_EVENT);
    }
};

// Upcoming events (used by `/recent-event`).
// `today` is `YYYY-MM-DD`.
export const findUpcomingEvents = (today, limit = 6) =>
    events().find({ eventDate: { $gte: today } }).sort({ eventDate: 1 }).limit(limit).toArray();

// All upcoming events (used by `/all-events`).
// `today` is `YYYY-MM-DD`.
export const findAllUpcomingEvents = (today) =>
    events().find({ eventDate: { $gte: today } }).sort({ eventDate: 1 }).toArray();

// Single event by id (used by `/event/:id` and the join flow).
export const findEventById = (id) => events().findOne({ _id: new ObjectId(id) });

// Events created by a given organizer (used by `/my-events/:email`).
// `today` is `YYYY-MM-DD`.
export const findMyEvents = (email, today) =>
    events().find({ email, eventDate: { $gte: today } }).toArray();

// Partially updates an event (used by `/edit-event/:id`).
export const updateEventById = (id, data) =>
    events().updateOne({ _id: new ObjectId(id) }, { $set: data });

// Deletes an event (used by `/delete-event/:id`).
export const deleteEventById = (id) => events().deleteOne({ _id: new ObjectId(id) });
