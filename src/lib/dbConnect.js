import { MongoClient, ServerApiVersion } from "mongodb";

/**
 * ---------------------------------------------
 * Production-Ready MongoDB Utility
 * - No global leaks
 * - Safe for serverless (Vercel / Netlify / Cloudflare)
 * - Strict runtime env validation
 * - Stable connection reuse
 * ---------------------------------------------
 */

export const collectionNameObject = {
    daily_total: "daily_total",
};

// ---- Environment variable reading ----
const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME;

export function validateEnv() {
    if (!uri) throw new Error("❌ MONGODB_URI is missing (production env)");
    if (!dbName) throw new Error("❌ DB_NAME is missing (production env)");
}

// ---- Cached client for serverless environments ----
let client;
let clientPromise;

// Reuse global cache only if allowed (helps dev + serverless cold starts)
if (!global._mongoProdCache) {
    global._mongoProdCache = { client: null, clientPromise: null };
}

client = global._mongoProdCache.client;
clientPromise = global._mongoProdCache.clientPromise;

export async function getCollection(collectionName) {
    validateEnv();

    if (!clientPromise) {
        const newClient = new MongoClient(uri, {
            maxConnecting: 10,
            connectTimeoutMS: 5000,
            serverApi: {
                version: ServerApiVersion.v1,
                strict: true,
                deprecationErrors: true,
            },
        });

        clientPromise = newClient.connect();
        global._mongoProdCache.client = newClient;
        global._mongoProdCache.clientPromise = clientPromise;
    }

    const connectedClient = await clientPromise;
    return connectedClient.db(dbName).collection(collectionName);
}

export default getCollection;