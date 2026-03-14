"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HEALTH_GOALS } from "@/data/seeds";
import { getHealthRecommendation } from "@/lib/ai-engine";
import { getSeedsByIds } from "@/data/seeds";

export default function HealthRecommendations() {
  const [goal, setGoal] = useState<string | null>(null);
  const rec = goal ? getHealthRecommendation(goal) : null;
  const seeds = rec ? getSeedsByIds(rec.seedIds) : [];

  return (
    <div className="rounded-2xl bg-white border border-drench-green/10 p-6 sm:p-8 shadow-lg">
      <h3 className="font-display text-xl font-semibold text-gray-900">AI Health Recommendation Engine</h3>
      <p className="mt-1 text-gray-600 text-sm">Choose a goal for a daily soaking recipe.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {HEALTH_GOALS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setGoal(g.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
              goal === g.id ? "bg-drench-green text-white" : "bg-drench-cream border border-drench-green/20 text-gray-700 hover:border-drench-green/40"
            }`}
          >
            <span>{g.icon}</span>
            {g.label}
          </button>
        ))}
      </div>
      <AnimatePresence>
        {rec && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 p-4 rounded-xl bg-drench-cream border border-drench-green/10"
          >
            <h4 className="font-display font-semibold text-drench-green">{rec.name}</h4>
            <p className="mt-2 text-gray-700 text-sm">{rec.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {seeds.map((s) => (
                <span
                  key={s.id}
                  className="text-xs px-2 py-1 rounded-full bg-drench-green/15 text-drench-green font-medium"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
