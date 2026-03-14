import { NextRequest, NextResponse } from "next/server";
import { getPairingSuggestions } from "@/lib/ai-engine";
import type { GoalId } from "@/data/seeds";

const VALID_GOALS: GoalId[] = ["gut_health", "energy", "skin_glow", "hair_growth", "weight_loss", "immunity"];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const goalId = body.goalId ?? body.goal;
    if (!goalId || !VALID_GOALS.includes(goalId)) {
      return NextResponse.json({ error: "Provide valid goalId: gut_health, energy, skin_glow, hair_growth, weight_loss, immunity" }, { status: 400 });
    }
    const suggestions = getPairingSuggestions(goalId);
    return NextResponse.json({ suggestions });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
