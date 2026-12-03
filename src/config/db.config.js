import { MongoClient } from "mongodb";
import { env } from "./env.config.js";
import { DB_NAME } from "../constants/collections.js";

let client = null;
let db = null;

// Connects to MongoDB (mirrors the original behaviour: logs and keeps the
// server running even when the connection fails — routes then respond with
// an "uninitialized collection" error).
export const connectToMongoDB = async () => {
    try {
        client = new MongoClient(`${env.MONGODB_URL}`);
        await client.connect();
        db = client.db(DB_NAME);
        console.log("MongoDb connected successfully");
        return client;
    } catch (error) {
        console.log(error);
        return undefined;
    }
};

// Returns the connected Db, or undefined when never connected.
export const getDb = () => db;

// Returns the collection, or undefined when never connected.
export const getCollection = (collectionName) => db?.collection(collectionName);

// Closes the connection gracefully (used on server shutdown).
export const closeMongoDB = async () => {
    if (client) {
        await client.close();
        client = null;
        db = null;
    }
};
