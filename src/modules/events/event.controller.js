import * as eventService from "./event.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendResponse, sendSuccess } from "../../utils/apiResponse.js";
import { getTodayDhaka, getTodayISO } from "../../utils/date.util.js";
import { AppError } from "../../helpers/appError.js";
import { NOT_FOUND } from "../../constants/errorCodes.js";
import {
    EVENT_ADDED_SUCCESSFULLY,
    UPCOMING_EVENTS_FOUND,
    EVENTS_FOUND,
    EVENTS_NOT_FOUND,
    EVENT_DELETED,
    EVENT_NOT_FOUND_SHORT,
    EVENT_UPDATED,
    NO_CHANGES_DETECTED,
    FAILED_TO_ADD_EVENT,
    INTERNAL_SERVER_ERROR_CAP,
} from "../../constants/messages.js";

// POST /add-event
export const addEvent = asyncHandler(
    async (request, response) => {
        const result = await eventService.insertEvent(request.body);
        return sendSuccess(response, 201, EVENT_ADDED_SUCCESSFULLY, {
            insertedId: result.insertedId,
        });
    },
    FAILED_TO_ADD_EVENT,
);

// GET /recent-event
export const getRecentEvents = asyncHandler(async (request, response) => {
    const events = await eventService.findUpcomingEvents(getTodayDhaka(), 6);
    return sendSuccess(response, 200, UPCOMING_EVENTS_FOUND, { data: events });
});

// GET /all-events — note: the original API answers with `success: false`.
export const getAllEvents = asyncHandler(async (request, response) => {
    const events = await eventService.findAllUpcomingEvents(getTodayDhaka());
    return sendResponse(response, {
        status: 200,
        success: false,
        message: EVENTS_FOUND,
        data: events,
    });
});

// GET /event/:id — note: the original API answers with `success: false`.
export const getEventById = asyncHandler(async (request, response) => {
    const { id } = request.params;
    const event = await eventService.findEventById(id);
    if (!event) {
        throw new AppError(404, EVENTS_NOT_FOUND, NOT_FOUND);
    }
    return sendResponse(response, {
        status: 200,
        success: false,
        message: EVENTS_FOUND,
        data: event,
    });
});

// GET /my-events/:email — note: the original API answers with `success: false`.
export const getMyEvents = asyncHandler(async (request, response) => {
    const { email } = request.params;
    const today = getTodayISO();
    const events = await eventService.findMyEvents(email, today);
    return sendResponse(response, {
        status: 200,
        success: false,
        message: EVENTS_FOUND,
        data: events,
    });
});

// PATCH /edit-event/:id
export const editEvent = asyncHandler(
    async (request, response) => {
        const { id } = request.params;
        const result = await eventService.updateEventById(id, request.body);

        if (result.matchedCount === 0) {
            throw new AppError(404, EVENT_NOT_FOUND_SHORT, NOT_FOUND);
        }

        const message = result.modifiedCount > 0 ? EVENT_UPDATED : NO_CHANGES_DETECTED;
        return sendSuccess(response, 200, message);
    },
    INTERNAL_SERVER_ERROR_CAP,
);

// DELETE /delete-event/:id
export const deleteEvent = asyncHandler(async (request, response) => {
    const { id } = request.params;
    const result = await eventService.deleteEventById(id);

    if (result.deletedCount === 0) {
        throw new AppError(404, EVENTS_NOT_FOUND, NOT_FOUND);
    }

    return sendSuccess(response, 200, EVENT_DELETED);
});
