import { MongoClient, ServerApiVersion } from "mongodb";

export const collectionNameObject = {
    daily_total: "daily_total"
};

const dbConnect = async (collectionName) => {
    const uri = process.env.MONGODB_URI;

    const client = new MongoClient(uri, {
        serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true,
        }
    });

    try {
        // Connect to the client
        await client.connect();

        // Ping the database to confirm connection
        await client.db(process.env.DB_NAME).command({ ping: 1 });

        console.log("✅ MongoDB connected successfully");

        // Return the requested collection
        return client.db(process.env.DB_NAME).collection(collectionName);

    } catch (error) {
        console.error("❌ Database connection failed:", error);
        throw new Error("Failed to connect to MongoDB");
    }
};

export default dbConnect;
