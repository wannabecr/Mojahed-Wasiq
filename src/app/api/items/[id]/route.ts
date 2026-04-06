import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import connectDB from "@/lib/db";
import Item from "@/models/Item";
import { itemSchema } from "@/lib/validations";
import mongoose from "mongoose";

type RouteParams = { params: Promise<{ id: string }> };

// GET /api/items/[id]
export async function GET(_req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid item ID" }, { status: 400 });
    }

    await connectDB();

    const item = await Item.findOne({
      _id: id,
      userId: new mongoose.Types.ObjectId(session.user.id),
    }).lean();

    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ item });
  } catch (error) {
    console.error("[ITEM_GET]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// PUT /api/items/[id]
export async function PUT(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid item ID" }, { status: 400 });
    }

    const body = await req.json();
    const validation = itemSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await connectDB();

    const item = await Item.findOneAndUpdate(
      { _id: id, userId: new mongoose.Types.ObjectId(session.user.id) },
      { ...validation.data },
      { new: true, runValidators: true }
    ).lean();

    if (!item) {
      return NextResponse.json({ error: "Item not found or not authorized" }, { status: 404 });
    }

    return NextResponse.json({ item });
  } catch (error) {
    console.error("[ITEM_PUT]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// DELETE /api/items/[id]
export async function DELETE(_req: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid item ID" }, { status: 400 });
    }

    await connectDB();

    const item = await Item.findOneAndDelete({
      _id: id,
      userId: new mongoose.Types.ObjectId(session.user.id),
    });

    if (!item) {
      return NextResponse.json({ error: "Item not found or not authorized" }, { status: 404 });
    }

    return NextResponse.json({ message: "Item deleted successfully" });
  } catch (error) {
    console.error("[ITEM_DELETE]", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
