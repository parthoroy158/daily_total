import { MongoClient, ServerApiVersion } from "mongodb";

export const collectionNameObject = {
    daily_total: "daily_total",
};

// ---- Environment variable reading (SAFE for Vercel builds) ----
const uri = process.env.MONGODB_URI || "";
const dbName = process.env.DB_NAME || "";

// Don't throw errors during build — only throw during API runtime
export function validateEnv() {
    if (!uri || !dbName) {
        throw new Error("❌ Missing MONGODB_URI or DB_NAME in environment variables");
    }
}

// ---- Global Mongo Client (prevents reconnection in dev) ----
let cached = global._mongoCache;

if (!cached) {
    cached = global._mongoCache = { client: null, clientPromise: null };
}

export async function getCollection(collectionName) {
    validateEnv();

    if (!cached.clientPromise) {
        const client = new MongoClient(uri, {
            serverApi: {
                version: ServerApiVersion.v1,
                strict: true,
                deprecationErrors: true,
            },
        });

        cached.client = client;
        cached.clientPromise = client.connect();
    }

    const client = await cached.clientPromise;

    return client.db(dbName).collection(collectionName);
}

export default getCollection;
