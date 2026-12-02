import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await db.announcement.findMany({
      where: { active: true },
      orderBy: { createdAt: "asc" },
    });
    return NextResponse.json({ announcements: items });
  } catch (error) {
    console.error("announcements error", error);
    return NextResponse.json({ announcements: [] }, { status: 500 });
  }
}
