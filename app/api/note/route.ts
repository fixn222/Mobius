import { NextResponse } from "next/server";
import connectDB from "@/app/lib/db";
import noteSchema from "@/app/lib/models/note.schema";

export async function POST(req: Request) {
  try {
    const { note } = await req.json();

    if (!note) {
      throw new Error("note is required");
    }
    const db = await connectDB();

    const newNote = await noteSchema.create({ note });

    return NextResponse.json(
      { message: "note created", newNote },
      { status: 201 },
    );
  } catch (err: unknown) {
    console.error("Internal Server Error", err);
    return NextResponse.json({ err });
  }
}

export async function GET() {
  try {
    await connectDB();

    const notes = await noteSchema.find();

    if (!notes) throw new Error("cannot find notes");

    return NextResponse.json({ notes }, { status: 200 });
  } catch (err: unknown) {
    console.error("Internal Server Error", err);
    return NextResponse.json({ err });
  }
}
