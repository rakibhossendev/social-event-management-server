// Date helpers shared by the routes that filter upcoming events.
// The original file used two different implementations for "today";
// both are kept here so behaviour stays identical per endpoint.

// Today in `YYYY-MM-DD` using the Asia/Dhaka time zone.
export const getTodayDhaka = () =>
    new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });

// Today in `YYYY-MM-DD` using ISO/UTC.
export const getTodayISO = () => new Date().toISOString().split("T")[0];
