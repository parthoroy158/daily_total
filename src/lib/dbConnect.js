// dbConnect.js
import { MongoClient } from "mongodb";

// const uri = "mongodb://127.0.0.1:27017";
// const uri= "mongodb+srv://test_daily:XSZU89lgZDBaSiuT@cluster0.qbyxney.mongodb.net/?appName=Cluster0";
// const uri= "mongodb+srv://test_daily:XSZU89lgZDBaSiuT@cluster0.qbyxney.mongodb.net/?appName=Cluster0";
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let db;

const connectDB = async () => {
  if (!db) {
    const connectedClient = await client.connect();

    db = connectedClient.db("test_daily");
  }

  return db;
};

export default connectDB;