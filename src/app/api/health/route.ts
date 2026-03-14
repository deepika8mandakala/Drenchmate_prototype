import { NextRequest, NextResponse } from "next/server";
import { getHealthRecommendation } from "@/lib/ai-engine";

const VALID_GOALS = ["skin", "hair", "gut_health", "immunity", "energy"];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const goal = body.goal ?? body.goalId;
    if (!goal || !VALID_GOALS.includes(goal)) {
      return NextResponse.json({ error: "Provide valid goal: skin, hair, gut_health, immunity, energy" }, { status: 400 });
    }
    const recommendation = getHealthRecommendation(goal);
    if (!recommendation) return NextResponse.json({ error: "No recommendation for this goal" }, { status: 404 });
    return NextResponse.json(recommendation);
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
