import { AppError } from "../helpers/appError.js";
import { INTERNAL_SERVER_ERROR } from "../constants/errorCodes.js";
import { INTERNAL_SERVER_ERROR as GENERIC_MESSAGE } from "../constants/messages.js";

// Global error handler. Renders `AppError`s with their original status /
// message / code and falls back to the standard 500 envelope for anything
// else (errors raised outside an `asyncHandler`).
export const errorHandler = (error, request, response, next) => {
    if (error instanceof AppError) {
        if (error.code) {
            return response.status(error.statusCode).send({
                success: false,
                message: error.message,
                error: { code: error.code },
            });
        }
        return response.status(error.statusCode).send({
            success: false,
            message: error.message,
        });
    }

    console.error(error);
    return response.status(500).send({
        success: false,
        message: GENERIC_MESSAGE,
        error: { code: INTERNAL_SERVER_ERROR },
    });
};

export default errorHandler;
