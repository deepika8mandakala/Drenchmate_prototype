"""
DRENCHMATE AI Recommendations Microservice
FastAPI service for soaking duration, seed pairing, and health recommendations.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(
    title="DRENCHMATE AI API",
    description="Nutrition recommendation engine: soaking times, seed pairing, health goals",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory seed data (can be replaced with DB)
SEEDS_DATA = {
    "almond": {"name": "Almond", "soak_min": 8, "soak_max": 8, "unit": "hours", "benefits": ["Vitamin E", "Healthy fats", "Skin glow"]},
    "chia": {"name": "Chia", "soak_min": 20, "soak_max": 30, "unit": "minutes", "benefits": ["Omega-3", "Fiber", "Energy"]},
    "fenugreek": {"name": "Fenugreek", "soak_min": 6, "soak_max": 8, "unit": "hours", "benefits": ["Gut health", "Hair growth", "Digestion"]},
    "cumin": {"name": "Cumin", "soak_min": 4, "soak_max": 6, "unit": "hours", "benefits": ["Digestion", "Immunity", "Iron"]},
    "fennel": {"name": "Fennel", "soak_min": 4, "soak_max": 6, "unit": "hours", "benefits": ["Gut health", "Bloating relief"]},
    "flax": {"name": "Flax seeds", "soak_min": 2, "soak_max": 4, "unit": "hours", "benefits": ["Omega-3", "Fiber", "Heart health"]},
    "aliv": {"name": "Aliv seeds", "soak_min": 4, "soak_max": 6, "unit": "hours", "benefits": ["Hair growth", "Calcium"]},
    "raisins": {"name": "Raisins", "soak_min": 30, "soak_max": 60, "unit": "minutes", "benefits": ["Iron", "Energy"]},
}

GOAL_PAIRINGS = {
    "gut_health": [
        {"name": "Gut Soother", "seeds": ["fenugreek", "cumin", "fennel"], "description": "Fenugreek + Cumin + Fennel for digestion."},
    ],
    "skin_glow": [
        {"name": "Skin Glow Mix", "seeds": ["chia", "almond", "raisins"], "description": "Vitamin E, omega-3, antioxidants."},
    ],
    "hair_growth": [
        {"name": "Hair Growth Mix", "seeds": ["aliv", "almond", "raisins"], "description": "Calcium, biotin, iron for hair."},
    ],
    "energy": [
        {"name": "Morning Boost", "seeds": ["almond", "raisins", "chia"], "description": "Natural energy blend."},
    ],
}

HEALTH_RECIPES = {
    "skin": {"name": "Daily Glow Soak", "seeds": ["chia", "almond", "raisins", "flax"], "description": "Soak overnight for skin benefits."},
    "hair": {"name": "Hair Growth Mix", "seeds": ["aliv", "almond", "raisins"], "description": "Soak 6–8 hours."},
    "gut_health": {"name": "Gut Health Blend", "seeds": ["fenugreek", "cumin", "fennel"], "description": "Soak 6–8 hours."},
    "immunity": {"name": "Immunity Booster", "seeds": ["cumin", "almond", "chia"], "description": "Zinc, vitamin E, antioxidants."},
    "energy": {"name": "Energy Kickstart", "seeds": ["almond", "raisins", "chia"], "description": "Soak overnight."},
}


class SoakingRequest(BaseModel):
    seed_ids: List[str]


class PairingRequest(BaseModel):
    goal_id: str


class HealthRequest(BaseModel):
    goal: str


@app.get("/health")
def health():
    return {"status": "ok", "service": "drenchmate-ai"}


@app.post("/api/soaking")
def soaking_calculate(req: SoakingRequest):
    results = []
    for sid in req.seed_ids:
        if sid not in SEEDS_DATA:
            continue
        s = SEEDS_DATA[sid]
        display = f"{s['soak_min']}–{s['soak_max']} {s['unit']}" if s["soak_min"] != s["soak_max"] else f"{s['soak_min']} {s['unit']}"
        results.append({
            "seed_id": sid,
            "seed_name": s["name"],
            "display_time": display,
            "benefits": s["benefits"],
            "explanation": "Soaking reduces phytic acid and improves nutrient absorption.",
        })
    return {"results": results}


@app.post("/api/pairing")
def pairing_suggest(req: PairingRequest):
    if req.goal_id not in GOAL_PAIRINGS:
        raise HTTPException(status_code=400, detail="Invalid goal_id")
    return {"suggestions": GOAL_PAIRINGS[req.goal_id]}


@app.post("/api/health")
def health_recommendation(req: HealthRequest):
    if req.goal not in HEALTH_RECIPES:
        raise HTTPException(status_code=400, detail="Invalid goal")
    return HEALTH_RECIPES[req.goal]


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
