import { db } from "@/db";
import { sections } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const id = searchParams.get("id");

  if (id) {
    const data = await db.select().from(sections).where(eq(sections.id, Number(id)));
    return NextResponse.json(data[0] || null);
  }

  if (type) {
    const data = await db.select().from(sections).where(eq(sections.type, type)).orderBy(sections.order);
    return NextResponse.json(data);
  }

  const data = await db.select().from(sections).orderBy(sections.order);
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await db.insert(sections).values(body).returning();
  return NextResponse.json(result[0]);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...data } = body;
  const result = await db.update(sections).set(data).where(eq(sections.id, id)).returning();
  return NextResponse.json(result[0]);
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  await db.delete(sections).where(eq(sections.id, id));
  return NextResponse.json({ success: true });
}
