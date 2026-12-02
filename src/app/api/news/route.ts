import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const featured = searchParams.get("featured");
    const category = searchParams.get("category");
    const limit = searchParams.get("limit");

    const where: Record<string, unknown> = {};
    if (featured === "1") where.featured = true;
    if (category) where.category = category;

    const articles = await db.newsArticle.findMany({
      where,
      orderBy: { date: "desc" },
      ...(limit ? { take: parseInt(limit, 10) } : {}),
    });
    return NextResponse.json({ articles });
  } catch (error) {
    console.error("news list error", error);
    return NextResponse.json({ articles: [] }, { status: 500 });
  }
}
