import * as joinedEventService from "./joinedEvent.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendError, sendSuccess } from "../../utils/apiResponse.js";
import { getTodayISO } from "../../utils/date.util.js";
import { NOT_FOUND, INTERNAL_SERVER_ERROR } from "../../constants/errorCodes.js";
import {
    JOIN_EVENT_SUCCESS,
    JOINED_EVENTS_FOUND,
    JOIN_EVENT_CANCELED,
    EVENTS_NOT_FOUND,
    INTERNAL_SERVER_ERROR as GENERIC_500_MESSAGE,
    INTERNAL_SERVER_ERROR_CAP,
} from "../../constants/messages.js";

// POST /join-event — validation chain (404/403/409) lives in the service.
export const joinEvent = asyncHandler(
    async (request, response) => {
        const result = await joinedEventService.joinEvent(request.body);
        return sendSuccess(response, 201, JOIN_EVENT_SUCCESS, { data: result });
    },
    INTERNAL_SERVER_ERROR_CAP,
);

// GET /my-joined-event/:email
export const getMyJoinedEvents = asyncHandler(async (request, response) => {
    const { email } = request.params;
    const today = getTodayISO();
    const events = await joinedEventService.findMyJoinedEvents(email, today);
    return sendSuccess(response, 200, JOINED_EVENTS_FOUND, { data: events });
});

// DELETE /cancel-event/:id
export const cancelEvent = async (request, response) => {
    try {
        const { id } = request.params;
        const result = await joinedEventService.cancelJoinEvent(id);

        if (result.deletedCount === 0) {
            return sendError(response, 404, EVENTS_NOT_FOUND, NOT_FOUND);
        }

        return sendSuccess(response, 200, JOIN_EVENT_CANCELED);
    } catch (error) {
        console.error(error);
        // Response envelope kept exactly as the original implementation
        // (legacy `code: { error: ... }` field instead of `error.code`).
        return response.status(500).send({
            success: false,
            message: GENERIC_500_MESSAGE,
            code: { error: INTERNAL_SERVER_ERROR },
        });
    }
};
