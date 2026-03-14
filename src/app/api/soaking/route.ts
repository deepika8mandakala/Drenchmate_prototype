import { NextRequest, NextResponse } from "next/server";
import { calculateSoaking } from "@/lib/ai-engine";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const seedIds = Array.isArray(body.seedIds) ? body.seedIds : body.seeds ?? [];
    if (seedIds.length === 0) {
      return NextResponse.json({ error: "Provide seedIds or seeds array" }, { status: 400 });
    }
    const results = calculateSoaking(seedIds);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
