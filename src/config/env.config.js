import "dotenv/config";

// Centralized environment configuration.
// Every other module reads environment values from here instead of
// touching `process.env` directly.
export const env = {
    MONGODB_URL: process.env.MONGODB_URL,
    CLIENT_BASE_URL: process.env.CLIENT_BASE_URL,
    PORT: Number(process.env.PORT) || 5000,
};

export default env;
