import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (id) {
    const data = await db.select().from(orders).where(eq(orders.id, Number(id)));
    return NextResponse.json(data[0] || null);
  }

  const data = await db.select().from(orders).orderBy(desc(orders.createdAt));
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await db.insert(orders).values({
    customerName: body.customerName,
    customerPhone: body.customerPhone,
    customerEmail: body.customerEmail || null,
    customerAddress: body.customerAddress || null,
    customerCity: body.customerCity || null,
    total: body.total,
    status: "pending",
    items: body.items,
    notes: body.notes || null,
  }).returning();
  return NextResponse.json(result[0]);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...data } = body;
  const result = await db.update(orders).set({ ...data, updatedAt: new Date() }).where(eq(orders.id, id)).returning();
  return NextResponse.json(result[0]);
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  await db.delete(orders).where(eq(orders.id, id));
  return NextResponse.json({ success: true });
}
