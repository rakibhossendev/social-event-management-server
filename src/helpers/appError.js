// Operational error carrying an HTTP status and an optional machine
// readable code. Thrown by services, rendered by the global error handler.
export class AppError extends Error {
    // `code` is a machine readable error code (e.g. NOT_FOUND).
    constructor(statusCode, message, code) {
        super(message);
        this.name = "AppError";
        this.statusCode = statusCode;
        this.code = code;
        this.isOperational = true;
    }
}

export default AppError;
