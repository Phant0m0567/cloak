import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q")?.trim();
    const building = searchParams.get("building");
    const department = searchParams.get("department");

    const where: Record<string, unknown> = {};
    if (building && building !== "All") where.building = building;
    if (department && department !== "All") where.department = department;
    if (q) {
      where.OR = [
        { name: { contains: q } },
        { title: { contains: q } },
        { department: { contains: q } },
        { building: { contains: q } },
      ];
    }

    const staff = await db.staffMember.findMany({
      where,
      orderBy: [{ building: "asc" }, { name: "asc" }],
    });
    return NextResponse.json({ staff });
  } catch (error) {
    console.error("staff error", error);
    return NextResponse.json({ staff: [] }, { status: 500 });
  }
}
