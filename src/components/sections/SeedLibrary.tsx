"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SEEDS, type Seed } from "@/data/seeds";

export default function SeedLibrary() {
  const [filter, setFilter] = useState<"all" | "indian_spice" | "global_superfood">("all");
  const [selected, setSelected] = useState<Seed | null>(null);

  const filtered = filter === "all" ? SEEDS : SEEDS.filter((s) => s.category === filter);

  return (
    <section id="seed-library" className="py-20 sm:py-28 bg-drench-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          Seed Knowledge Graph
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center text-gray-600 max-w-2xl mx-auto"
        >
          Indian spices and global superfoods—soaking times, benefits, and best pairings.
        </motion.p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {(["all", "indian_spice", "global_superfood"] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                filter === f ? "bg-drench-green text-white" : "bg-white border border-drench-green/20 text-gray-700"
              }`}
            >
              {f === "all" ? "All" : f === "indian_spice" ? "Indian spices" : "Global superfoods"}
            </button>
          ))}
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((seed, i) => (
            <motion.button
              key={seed.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.03 * i }}
              onClick={() => setSelected(seed)}
              className="p-4 rounded-xl bg-white border border-drench-green/10 text-left hover:border-drench-green/30 hover:shadow-md transition-all"
            >
              <div className="flex justify-between items-start">
                <span className="font-display font-semibold text-gray-900">{seed.name}</span>
                <span className="text-xs text-drench-green font-medium">
                  {seed.soakingTimeMin === seed.soakingTimeMax
                    ? `${seed.soakingTimeMin} ${seed.soakingTimeUnit}`
                    : `${seed.soakingTimeMin}–${seed.soakingTimeMax} ${seed.soakingTimeUnit}`}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">
                {seed.benefits.slice(0, 3).map((b) => (
                  <span key={b} className="text-xs px-1.5 py-0.5 rounded bg-drench-green/10 text-drench-green">
                    {b}
                  </span>
                ))}
              </div>
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl"
              >
                <h3 className="font-display text-xl font-semibold text-gray-900">{selected.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{selected.description}</p>
                <p className="mt-2 text-drench-green font-medium">
                  Soaking: {selected.soakingTimeMin}–{selected.soakingTimeMax} {selected.soakingTimeUnit}
                </p>
                <p className="mt-2 text-sm text-gray-600">Benefits: {selected.benefits.join(", ")}</p>
                <p className="mt-2 text-sm text-gray-600">Best with: {selected.bestPairings.join(", ")}</p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="mt-6 w-full py-2 rounded-full bg-drench-green text-white font-medium"
                >
                  Close
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
