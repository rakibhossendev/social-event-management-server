import { AppError } from "../helpers/appError.js";
import { INTERNAL_SERVER_ERROR as ERROR_CODE } from "../constants/errorCodes.js";
import { INTERNAL_SERVER_ERROR as ERROR_MESSAGE } from "../constants/messages.js";

// Wraps an async route handler so rejections are forwarded to the
// Express error handler instead of crashing the process.
// `fallbackMessage` is used when an unexpected (non AppError) error occurs.
export const asyncHandler = (handler, fallbackMessage = ERROR_MESSAGE) => {
    return (request, response, next) => {
        Promise.resolve(handler(request, response, next)).catch((error) => {
            if (!(error instanceof AppError)) {
                console.error(error);
                return next(new AppError(500, fallbackMessage, ERROR_CODE));
            }
            next(error);
        });
    };
};

export default asyncHandler;
