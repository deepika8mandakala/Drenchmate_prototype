"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GOALS, type GoalId } from "@/data/seeds";
import { getPairingSuggestions, type PairingSuggestion } from "@/lib/ai-engine";

export default function SeedPairing() {
  const [goal, setGoal] = useState<GoalId | null>(null);
  const [suggestions, setSuggestions] = useState<PairingSuggestion[]>([]);

  const handleGoal = (id: GoalId) => {
    setGoal(id);
    setSuggestions(getPairingSuggestions(id));
  };

  return (
    <div className="rounded-2xl bg-white border border-drench-green/10 p-6 sm:p-8 shadow-lg">
      <h3 className="font-display text-xl font-semibold text-gray-900">Smart Seed Pairing Engine</h3>
      <p className="mt-1 text-gray-600 text-sm">Choose a goal; AI suggests seed combinations.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {GOALS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => handleGoal(g.id)}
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
        {suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 space-y-4"
          >
            <h4 className="font-display font-semibold text-drench-green">Suggested combinations</h4>
            {suggestions.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                className="p-4 rounded-xl bg-drench-cream border border-drench-green/10"
              >
                <h5 className="font-semibold text-gray-900">{s.name}</h5>
                <p className="mt-1 text-sm text-gray-600">{s.description}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {s.seeds.map((seed) => (
                    <span
                      key={seed.id}
                      className="text-xs px-2 py-1 rounded-full bg-drench-green/15 text-drench-green font-medium"
                    >
                      {seed.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
