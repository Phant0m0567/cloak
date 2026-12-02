import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

export const dynamic = "force-dynamic";

const ContactSchema = z.object({
  name: z.string().min(1, "Name is required").max(120),
  email: z.string().email("A valid email is required"),
  topic: z.string().min(1).max(80),
  message: z.string().min(1, "Message is required").max(4000),
});

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = ContactSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all fields with a valid email address." },
        { status: 400 }
      );
    }
    const saved = await db.contactMessage.create({ data: parsed.data });
    return NextResponse.json({
      ok: true,
      id: saved.id,
      message:
        "Thank you for contacting Cedar Grove Area School District. Your message has been received and will be routed to the appropriate office. We typically respond within two business days.",
    });
  } catch (error) {
    console.error("contact error", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again." },
      { status: 500 }
    );
  }
}
