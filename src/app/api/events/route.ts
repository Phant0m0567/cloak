import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const limit = searchParams.get("limit");

    const where: Record<string, unknown> = {};
    if (category && category !== "All") where.category = category;

    const events = await db.event.findMany({
      where,
      orderBy: { date: "asc" },
      ...(limit ? { take: parseInt(limit, 10) } : {}),
    });
    return NextResponse.json({ events });
  } catch (error) {
    console.error("events error", error);
    return NextResponse.json({ events: [] }, { status: 500 });
  }
}
