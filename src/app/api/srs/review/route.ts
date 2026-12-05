import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
export const dynamic = "force-dynamic";
export const runtime = "nodejs";

  answersMatch,
  nextSchedule,
  type SrsRating,
} from "@/lib/srs/schedule";

export async function POST(req: Request) {
  const body = await req.json();
  const cardId = typeof body.cardId === "string" ? body.cardId : "";
  const answer = typeof body.answer === "string" ? body.answer : "";
  const rating = body.rating as SrsRating | undefined;

  const card = await prisma.card.findUnique({ where: { id: cardId } });
  if (!card) {
    return NextResponse.json({ error: "Card not found" }, { status: 404 });
  }

  const expected = card.type === "vocab" ? card.front : card.back;
  const correct = answersMatch(expected, answer);

  if (!rating) {
    return NextResponse.json({
      correct,
      expected,
      given: answer,
      card,
    });
  }

  if (!["again", "hard", "good", "easy"].includes(rating)) {
    return NextResponse.json({ error: "Invalid rating" }, { status: 400 });
  }

  const effective: SrsRating = correct ? rating : "again";
  const next = nextSchedule(
    effective,
    card.interval,
    card.easeFactor,
    card.reviewCount,
    card.lapses
  );

  const updated = await prisma.card.update({
    where: { id: card.id },
    data: next,
  });

  return NextResponse.json({
    correct,
    expected,
    given: answer,
    card: updated,
    appliedRating: effective,
  });
}
