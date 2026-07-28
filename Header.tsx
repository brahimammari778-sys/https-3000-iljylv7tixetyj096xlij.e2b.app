import { db } from "@/db";
import { settings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const data = await db.select().from(settings);
  const map: Record<string, string> = {};
  data.forEach(s => { map[s.key] = s.value || ""; });
  return NextResponse.json(map);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const updates = body as Record<string, string>;

  for (const [key, value] of Object.entries(updates)) {
    const existing = await db.select().from(settings).where(eq(settings.key, key));
    if (existing.length > 0) {
      await db.update(settings).set({ value }).where(eq(settings.key, key));
    } else {
      await db.insert(settings).values({ key, value });
    }
  }

  return NextResponse.json({ success: true });
}
