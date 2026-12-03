// Every response message string in one place.
//
// NOTE: the original API contained casing inconsistencies (e.g. "data find
// successfully" vs "Data find successfully"). They are preserved verbatim
// here so existing frontend code keeps working unchanged.

// Health
export const SERVER_RUNNING = "Express Server was running";
export const PAGE_NOT_FOUND = "Route not found";

// Events
export const EVENT_ADDED_SUCCESSFULLY = "Event added successfully";
export const COLLECTION_NOT_INITIALIZED = "MongoDB collection is not initialized";
export const FAILED_TO_ADD_EVENT = "Failed to add event";
export const UPCOMING_EVENTS_FOUND = "Data find successfully"; // /recent-event
export const EVENTS_FOUND = "data find successfully"; // /all-events, /event/:id, /my-events
export const EVENTS_NOT_FOUND = "Data not found";
export const EVENT_NOT_FOUND = "Event not found";
export const EVENT_NOT_FOUND_SHORT = "not found";
export const EVENT_DELETED = "Event Deleted successfully";
export const EVENT_UPDATED = "Event Data updated successfully";
export const NO_CHANGES_DETECTED = "No Changes detected";

// Joined events
export const EVENT_OWNER_ONLY = "This event is your's";
export const ALREADY_JOINED = "You have already joined this event";
export const JOIN_EVENT_SUCCESS = "Successfully joined event";
export const JOINED_EVENTS_FOUND = "Joined Data find successfully";
export const JOIN_EVENT_CANCELED = "Joined Event canceled successfully";

// Auth
export const UNAUTHORIZED_MISSING = "OOps! Your are not authorized user!!!!!";
export const UNAUTHORIZED_NO_TOKEN = "OOPs! You are not authorized user!!!.";
export const UNAUTHORIZED_INVALID_TOKEN = "Invalid or expired token";

// Errors
export const INTERNAL_SERVER_ERROR = "Internal server error";
export const INTERNAL_SERVER_ERROR_CAP = "Internal Server Error";
