"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SEEDS } from "@/data/seeds";
import { calculateSoaking, summarizeBatchSoaking, type SoakingResult, type BatchSoakingSummary } from "@/lib/ai-engine";

function formatBatchTime(summary: BatchSoakingSummary): string {
  const { batchMinHours, batchMaxHours } = summary;
  const round = (v: number) => Math.round(v * 10) / 10;
  const min = round(batchMinHours);
  const max = round(batchMaxHours);
  if (Math.abs(min - max) < 0.25) {
    return `${min.toString().replace(".0", "")} hours`;
  }
  return `${min.toString().replace(".0", "")}–${max.toString().replace(".0", "")} hours`;
}

export default function SoakingCalculator() {
  const [selected, setSelected] = useState<string[]>([]);
  const [results, setResults] = useState<SoakingResult[] | null>(null);
  const [summary, setSummary] = useState<BatchSoakingSummary | null>(null);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setResults(null);
    setSummary(null);
  };

  const runCalculation = () => {
    if (selected.length === 0) return;
    const calculated = calculateSoaking(selected);
    setResults(calculated);
    setSummary(summarizeBatchSoaking(calculated));
  };

  return (
    <div className="rounded-2xl bg-white border border-drench-green/10 p-6 sm:p-8 shadow-lg">
      <h3 className="font-display text-xl font-semibold text-gray-900">AI Seed Soaking Calculator</h3>
      <p className="mt-1 text-gray-600 text-sm">Select seeds to get optimal soaking times and benefits.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {SEEDS.map((seed) => (
          <button
            key={seed.id}
            type="button"
            onClick={() => toggle(seed.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selected.includes(seed.id)
                ? "bg-drench-green text-white"
                : "bg-drench-cream border border-drench-green/20 text-gray-700 hover:border-drench-green/40"
            }`}
          >
            {seed.name}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={runCalculation}
        disabled={selected.length === 0}
        className="mt-6 px-6 py-3 rounded-full bg-drench-green text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-drench-green-dark transition-colors"
      >
        Calculate soaking time
      </button>
      <AnimatePresence>
        {results && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-8 space-y-4"
          >
            {summary && (
              <div className="rounded-xl bg-drench-green/5 border border-drench-green/30 p-4">
                <p className="text-xs font-semibold text-drench-green uppercase tracking-wide">Batch soak time</p>
                <p className="mt-1 text-sm text-gray-800">
                  Soak all selected seeds together for about{" "}
                  <span className="font-semibold text-drench-green">{formatBatchTime(summary)}</span> (determined by{" "}
                  {summary.driverSeedName}).
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  We wait for the slowest seed so everything finishes safely and nutrients are fully activated.
                </p>
              </div>
            )}
            <h4 className="font-display font-semibold text-drench-green">Per-seed soaking</h4>
            <ul className="space-y-3">
              {results.map((r, i) => (
                <motion.li
                  key={r.seedId}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="p-4 rounded-xl bg-drench-cream border border-drench-green/10"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-gray-900">{r.seedName}</span>
                    <span className="text-drench-green font-medium">{r.displayTime}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">{r.explanation}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {r.benefits.map((b) => (
                      <span key={b} className="text-xs px-2 py-0.5 rounded-full bg-drench-green/10 text-drench-green">
                        {b}
                      </span>
                    ))}
                  </div>
                </motion.li>
              ))}
            </ul>
            <p className="text-sm text-gray-500">
              Benefits of soaking: reduced phytic acid, improved digestion, better nutrient absorption.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
