import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const now = new Date();
  const due = await prisma.card.findMany({
    where: { nextReview: { lte: now } },
    orderBy: { nextReview: "asc" },
    take: 40,
  });
  const remaining = await prisma.card.count({
    where: { nextReview: { lte: now } },
  });
  return NextResponse.json({ due, remaining });
}
