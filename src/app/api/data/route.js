"use server";


import dbConnect, { collectionNameObject } from '@/lib/dbConnect';
import { NextResponse } from 'next/server';

export const GET = async () => {
    try {
        const collection = await dbConnect(collectionNameObject.daily_total);
        const result = await collection.find({}).toArray();
        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
};

let mealEntries = []; // In-memory storage for now


export async function POST(request) {
  try {
    const body = await request.json();
    console.log("This is the body from server:", body);

    if (!body.date || !body.amount) {
      return NextResponse.json(
        { error: "Date and amount are required" },
        { status: 400 }
      );
    }

    // Connect to MongoDB collection
    const collection = await dbConnect(collectionNameObject.daily_total);

    // Insert the new entry
    const result = await collection.insertOne(body);

    console.log("Inserted document ID:", result.insertedId);

    // Return success and inserted ID
    return NextResponse.json({
      message: "Entry saved successfully",
      insertedId: result.insertedId,
    });
  } catch (error) {
    console.error("Failed to save entry:", error);
    return NextResponse.json(
      { error: "Failed to save entry" },
      { status: 500 }
    );
  }
}