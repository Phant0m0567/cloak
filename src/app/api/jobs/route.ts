import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");

    const where: Record<string, unknown> = {};
    if (category && category !== "All") where.category = category;

    const jobs = await db.jobPosting.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ jobs });
  } catch (error) {
    console.error("jobs error", error);
    return NextResponse.json({ jobs: [] }, { status: 500 });
  }
}
