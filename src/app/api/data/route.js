"use server"
import { NextResponse } from "next/server";
import connectDB from "@/lib/dbConnect";

export async function GET() {
  try {
    const db = await connectDB();

    const data = await db
      .collection("test_daily")
      .find({})
      .toArray();
    console.log("Fetched data:", data);
    return NextResponse.json(data);

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Database error" },
      { status: 500 }
    );
  }
}



const getCollection = async (collectionName) => {
  const db = await connectDB();

  return db.collection(collectionName);
};

export async function POST(request) {
  try {
    const body = await request.json();

    const { name, item, date, amount } = body;

    // Validation
    if (!name || !item || !date || !amount) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const collection = await getCollection("test_daily");

    const result = await collection.insertOne({
      name,
      item,
      date,
      amount,
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      insertedId: result.insertedId,
    });

  } catch (error) {
    console.error("POST Error:", error);

    return NextResponse.json(
      { error: "Failed to save entry" },
      { status: 500 }
    );
  }
}
