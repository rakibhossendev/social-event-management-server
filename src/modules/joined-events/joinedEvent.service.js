import { ObjectId } from "mongodb";
import { requireCollection } from "../../helpers/collection.helper.js";
import { AppError } from "../../helpers/appError.js";
import { ADD_EVENT_COLLECTION, JOINED_EVENT_COLLECTION } from "../../constants/collections.js";
import { NOT_FOUND, CANT_JOIN, ALREADY_JOINED } from "../../constants/errorCodes.js";
import { EVENT_NOT_FOUND, EVENT_OWNER_ONLY, ALREADY_JOINED as ALREADY_JOINED_MESSAGE } from "../../constants/messages.js";

const joined = () => requireCollection(JOINED_EVENT_COLLECTION);

// Single event by id (ownership + existence checks live in the join flow).
export const findEventById = (id) =>
    requireCollection(ADD_EVENT_COLLECTION).findOne({ _id: new ObjectId(id) });

// Runs the full join validation chain and inserts the participation record.
// Throws an AppError carrying the matching HTTP status and error code:
// 404 NOT_FOUND / 403 CANT'T_JOIN / 409 ALREADY_JOINED.
export const joinEvent = async ({ eventId, email, postJoinEvent }) => {
    const event = await findEventById(eventId);

    if (!event) {
        throw new AppError(404, EVENT_NOT_FOUND, NOT_FOUND);
    }

    // Loose comparison kept from the original implementation on purpose.
    if (event.email == email) {
        throw new AppError(403, EVENT_OWNER_ONLY, CANT_JOIN);
    }

    const alreadyJoined = await joined().findOne({
        eventId: new ObjectId(eventId),
        participateEmail: email,
    });

    if (alreadyJoined) {
        throw new AppError(409, ALREADY_JOINED_MESSAGE, ALREADY_JOINED);
    }

    return joined().insertOne({
        ...postJoinEvent,
        eventId: new ObjectId(eventId),
        joinedAt: new Date(),
    });
};

// Joined events of a participant (used by `/my-joined-event/:email`).
// `today` is `YYYY-MM-DD`.
export const findMyJoinedEvents = (email, today) =>
    joined().find({ participateEmail: email, eventDate: { $gte: today } }).toArray();

// Cancels a participation (used by `/cancel-event/:id`).
export const cancelJoinEvent = (eventId) => joined().deleteOne({ eventId: new ObjectId(eventId) });
