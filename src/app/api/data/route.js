"use server"
import { NextResponse } from "next/server";
import getCollection, { collectionNameObject } from "@/lib/dbConnect";

export async function GET() {
  try {
    const collection = await getCollection(collectionNameObject.daily_total);
    const data = await collection.find({}).toArray();

    return NextResponse.json(data);
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.name || !body.item || !body.date || !body.amount) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const collection = await getCollection(collectionNameObject.daily_total);
    await collection.insertOne(body);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json({ error: "Failed to save entry" }, { status: 500 });
  }
}
