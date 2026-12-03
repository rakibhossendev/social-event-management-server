import { AppError } from "./appError.js";
import { getCollection } from "../config/db.config.js";
import { COLLECTION_NOT_INITIALIZED } from "../constants/messages.js";

// Returns a MongoDB collection or throws a 500 AppError when the database
// connection was never established (replaces the per-route
// `if (!collection)` guards from the original file).
export const requireCollection = (collectionName) => {
    const collection = getCollection(collectionName);
    if (!collection) {
        throw new AppError(500, COLLECTION_NOT_INITIALIZED);
    }
    return collection;
};

export default requireCollection;
