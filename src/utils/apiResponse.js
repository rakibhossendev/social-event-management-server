// Response helpers that reproduce the exact envelope used by the original
// `index.js` (including the legacy endpoints that return `success: false`
// on a successful fetch — see `sendResponse`).

// Low level response builder.
export const sendResponse = (response, { status = 200, success, message, ...body }) => {
    return response.status(status).send({ success, message, ...body });
};

// `body` holds extra fields (e.g. `{ data }`, `{ insertedId }`).
export const sendSuccess = (response, status, message, body = {}) => {
    return sendResponse(response, { status, success: true, message, ...body });
};

// `code` is the machine readable error code (`error.code`).
export const sendError = (response, status, message, code) => {
    return sendResponse(
        response,
        code
            ? { status, success: false, message, error: { code } }
            : { status, success: false, message },
    );
};

export default sendSuccess;
