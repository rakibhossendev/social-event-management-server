import { sendError } from "../utils/apiResponse.js";
import { NOT_FOUND } from "../constants/errorCodes.js";
import { PAGE_NOT_FOUND } from "../constants/messages.js";

// Returns a JSON 404 for any request that matched no route.
export const notFound = (request, response) => {
    return sendError(response, 404, PAGE_NOT_FOUND, NOT_FOUND);
};

export default notFound;
