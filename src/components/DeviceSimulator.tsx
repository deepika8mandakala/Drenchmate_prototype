"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Step = "idle" | "seeds" | "liquid" | "schedule" | "running" | "notification";

const LIQUIDS = ["Water", "Milk", "Curd"];
const STEPS: { key: Step; label: string; icon: string }[] = [
  { key: "seeds", label: "Add seeds", icon: "🌱" },
  { key: "liquid", label: "Choose liquid", icon: "💧" },
  { key: "schedule", label: "Set schedule", icon: "⏰" },
  { key: "running", label: "Soaking...", icon: "🔄" },
  { key: "notification", label: "Ready!", icon: "✅" },
];

export default function DeviceSimulator() {
  const [step, setStep] = useState<Step>("idle");
  const [liquid, setLiquid] = useState<string>("Water");
  const [schedule, setSchedule] = useState<string>("Tonight 10 PM");

  const start = () => setStep("seeds");
  const next = () => {
    const idx = STEPS.findIndex((s) => s.key === step);
    if (idx < STEPS.length - 1) setStep(STEPS[idx + 1].key);
    else setStep("idle");
  };
  const reset = () => setStep("idle");

  return (
    <div className="rounded-2xl bg-white border border-drench-green/10 p-6 sm:p-8 shadow-lg">
      <h3 className="font-display text-xl font-semibold text-gray-900">Device Simulator</h3>
      <p className="mt-1 text-gray-600 text-sm">Simulate the DRENCHMATE flow: add seeds → liquid → schedule → run.</p>

      {step === "idle" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-center"
        >
          <div className="w-24 h-24 mx-auto rounded-2xl bg-drench-cream border-2 border-drench-green/20 flex items-center justify-center text-4xl">
            📦
          </div>
          <p className="mt-4 text-gray-600">Run a quick simulation of the device.</p>
          <button
            type="button"
            onClick={start}
            className="mt-6 px-8 py-3 rounded-full bg-drench-green text-white font-medium hover:bg-drench-green-dark transition-colors"
          >
            Start simulation
          </button>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {step === "seeds" && (
          <motion.div
            key="seeds"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-8"
          >
            <div className="flex items-center gap-2 text-drench-green font-medium">
              <span className="text-2xl">🌱</span> Step 1: Add seeds
            </div>
            <p className="mt-2 text-gray-600 text-sm">Seeds loaded into compartments (Almond, Chia, Fenugreek).</p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={next}
                className="px-4 py-2 rounded-full bg-drench-green text-white text-sm font-medium"
              >
                Next
              </button>
              <button type="button" onClick={reset} className="px-4 py-2 rounded-full border border-gray-300 text-sm">
                Reset
              </button>
            </div>
          </motion.div>
        )}
        {step === "liquid" && (
          <motion.div
            key="liquid"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-8"
          >
            <div className="flex items-center gap-2 text-drench-green font-medium">
              <span className="text-2xl">💧</span> Step 2: Choose liquid
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {LIQUIDS.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLiquid(l)}
                  className={`px-4 py-2 rounded-full text-sm font-medium ${
                    liquid === l ? "bg-drench-green text-white" : "bg-drench-cream border border-drench-green/20"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={next}
                className="px-4 py-2 rounded-full bg-drench-green text-white text-sm font-medium"
              >
                Next
              </button>
              <button type="button" onClick={reset} className="px-4 py-2 rounded-full border border-gray-300 text-sm">
                Reset
              </button>
            </div>
          </motion.div>
        )}
        {step === "schedule" && (
          <motion.div
            key="schedule"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-8"
          >
            <div className="flex items-center gap-2 text-drench-green font-medium">
              <span className="text-2xl">⏰</span> Step 3: Set schedule
            </div>
            <p className="mt-2 text-gray-600 text-sm">Soaking will start at: {schedule}</p>
            <select
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              className="mt-4 px-4 py-2 rounded-lg border border-drench-green/20 bg-white"
            >
              <option>Tonight 10 PM</option>
              <option>Tomorrow 6 AM</option>
              <option>Custom</option>
            </select>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={next}
                className="px-4 py-2 rounded-full bg-drench-green text-white text-sm font-medium"
              >
                Start soaking
              </button>
              <button type="button" onClick={reset} className="px-4 py-2 rounded-full border border-gray-300 text-sm">
                Reset
              </button>
            </div>
          </motion.div>
        )}
        {step === "running" && (
          <motion.div
            key="running"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-8"
          >
            <div className="flex items-center gap-2 text-drench-green font-medium">
              <span className="text-2xl animate-pulse">🔄</span> Soaking in progress...
            </div>
            <div className="mt-4 flex gap-2 rounded-xl bg-drench-cream p-4">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-12 h-12 rounded-lg bg-drench-green/20"
              />
              <div className="flex-1">
                <p className="font-medium">Water filling → Soaking chamber</p>
                <p className="text-sm text-gray-500">Estimated completion: 8 hours (longest: Almond)</p>
              </div>
            </div>
            <button
              type="button"
              onClick={next}
              className="mt-6 px-4 py-2 rounded-full bg-drench-green text-white text-sm font-medium"
            >
              Simulate completion
            </button>
          </motion.div>
        )}
        {step === "notification" && (
          <motion.div
            key="notification"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-8"
          >
            <div className="flex items-center gap-2 text-drench-green font-medium">
              <span className="text-2xl">✅</span> Soaking complete
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 p-4 rounded-xl bg-drench-green/10 border border-drench-green/20"
            >
              <p className="font-semibold text-drench-green">📱 Notification</p>
              <p className="mt-1 text-sm text-gray-700">Your soaked seeds are ready. Dispensing tray is filled. Enjoy!</p>
            </motion.div>
            <button
              type="button"
              onClick={reset}
              className="mt-6 px-4 py-2 rounded-full bg-drench-green text-white text-sm font-medium"
            >
              Run again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
