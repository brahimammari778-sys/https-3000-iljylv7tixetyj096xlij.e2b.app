import { db } from "@/db";
import { products } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const categoryId = searchParams.get("categoryId");
  const featured = searchParams.get("featured");
  const slug = searchParams.get("slug");

  let query = db.select().from(products).orderBy(products.order);

  if (slug) {
    const data = await db.select().from(products).where(eq(products.slug, slug));
    return NextResponse.json(data[0] || null);
  }

  let conditions = [];
  if (categoryId) conditions.push(eq(products.categoryId, Number(categoryId)));
  if (featured === "true") conditions.push(eq(products.featured, true));

  if (conditions.length > 0) {
    const data = await db.select().from(products).where(sql.join(conditions, sql.raw(" AND "))).orderBy(products.order);
    return NextResponse.json(data);
  }

  const data = await query;
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const result = await db.insert(products).values(body).returning();
  return NextResponse.json(result[0]);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...data } = body;
  const result = await db.update(products).set(data).where(eq(products.id, id)).returning();
  return NextResponse.json(result[0]);
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  await db.delete(products).where(eq(products.id, id));
  return NextResponse.json({ success: true });
}
