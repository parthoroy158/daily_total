import { NextResponse } from "next/server";
import { getCollection, collectionNameObject } from "@/lib/dbConnect";

// GET all entries
export async function GET() {
    try {
        const collection = await getCollection(collectionNameObject.daily_total);
        const entries = await collection.find().toArray();
        return NextResponse.json(entries);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch entries" }, { status: 500 });
    }
}

// POST new entry
export async function POST(request) {
    try {
        const body = await request.json();
        if (!body.name || !body.item || !body.date || !body.amount)
            return NextResponse.json({ error: "All fields required" }, { status: 400 });

        const collection = await getCollection(collectionNameObject.daily_total);
        await collection.insertOne(body);

        return NextResponse.json({ message: "Entry added successfully" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to add entry" }, { status: 500 });
    }
}
