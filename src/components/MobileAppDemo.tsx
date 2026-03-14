"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Screen = "dashboard" | "library" | "schedule" | "notifications" | "insights";

const screens: { key: Screen; label: string; icon: string }[] = [
  { key: "dashboard", label: "Dashboard", icon: "📱" },
  { key: "library", label: "Seed library", icon: "📚" },
  { key: "schedule", label: "Schedule", icon: "⏰" },
  { key: "notifications", label: "Notifications", icon: "🔔" },
  { key: "insights", label: "Health insights", icon: "📊" },
];

export default function MobileAppDemo() {
  const [screen, setScreen] = useState<Screen>("dashboard");

  return (
    <div className="rounded-2xl bg-white border border-drench-green/10 p-6 sm:p-8 shadow-lg">
      <h3 className="font-display text-xl font-semibold text-gray-900">Mobile App UI Demo</h3>
      <p className="mt-1 text-gray-600 text-sm">Simulated app screens: dashboard, library, schedule, notifications, insights.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {screens.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setScreen(s.key)}
            className={`px-3 py-2 rounded-lg text-sm font-medium ${
              screen === s.key ? "bg-drench-green text-white" : "bg-drench-cream border border-drench-green/20"
            }`}
          >
            {s.icon} {s.label}
          </button>
        ))}
      </div>
      <div className="mt-8 mx-auto w-72 rounded-3xl border-4 border-gray-800 bg-gray-900 p-2 shadow-xl">
        <div className="rounded-2xl bg-drench-cream min-h-[400px] overflow-hidden">
          <div className="h-8 flex items-center justify-center border-b border-drench-green/10 bg-drench-green text-white text-xs font-medium rounded-t-xl">
            DRENCHMATE
          </div>
          <AnimatePresence mode="wait">
            {screen === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 space-y-4"
              >
                <p className="text-xs font-semibold text-drench-green">Today</p>
                <div className="rounded-xl bg-white border border-drench-green/10 p-3">
                  <p className="text-sm font-medium">Soaking now</p>
                  <p className="text-xs text-gray-500">Almond, Chia, Fenugreek • Ready in 6h</p>
                </div>
                <div className="rounded-xl bg-white border border-drench-green/10 p-3">
                  <p className="text-sm font-medium">Next: Energy mix</p>
                  <p className="text-xs text-gray-500">Scheduled 10 PM</p>
                </div>
                <p className="text-xs font-semibold text-drench-green mt-4">Quick start</p>
                <button type="button" className="w-full py-2 rounded-lg bg-drench-green text-white text-sm font-medium">
                  Add new soak
                </button>
              </motion.div>
            )}
            {screen === "library" && (
              <motion.div
                key="library"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 space-y-2"
              >
                <p className="text-xs font-semibold text-drench-green">Seed library</p>
                {["Almond", "Chia", "Fenugreek", "Cumin", "Flax", "Aliv"].map((name, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-drench-green/10">
                    <span className="text-sm">{name}</span>
                    <span className="text-xs text-gray-500">8h / 30m / 6h...</span>
                  </div>
                ))}
              </motion.div>
            )}
            {screen === "schedule" && (
              <motion.div
                key="schedule"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 space-y-4"
              >
                <p className="text-xs font-semibold text-drench-green">Schedule soaking</p>
                <div className="rounded-xl bg-white border border-drench-green/10 p-3">
                  <p className="text-xs text-gray-500">Start time</p>
                  <p className="text-sm font-medium">Tonight 10:00 PM</p>
                </div>
                <div className="rounded-xl bg-white border border-drench-green/10 p-3">
                  <p className="text-xs text-gray-500">Seeds</p>
                  <p className="text-sm font-medium">Gut Health mix</p>
                </div>
                <button type="button" className="w-full py-2 rounded-lg bg-drench-green text-white text-sm font-medium">
                  Confirm
                </button>
              </motion.div>
            )}
            {screen === "notifications" && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 space-y-3"
              >
                <p className="text-xs font-semibold text-drench-green">Notifications</p>
                <div className="rounded-xl bg-drench-green/10 border border-drench-green/20 p-3">
                  <p className="text-sm font-medium">Soaking complete</p>
                  <p className="text-xs text-gray-600">Your seeds are ready. Dispensing tray is filled.</p>
                  <p className="text-xs text-gray-400 mt-1">Just now</p>
                </div>
                <div className="rounded-xl bg-white border border-drench-green/10 p-3 opacity-80">
                  <p className="text-sm font-medium">Reminder</p>
                  <p className="text-xs text-gray-500">Energy mix starts in 1 hour.</p>
                </div>
              </motion.div>
            )}
            {screen === "insights" && (
              <motion.div
                key="insights"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 space-y-4"
              >
                <p className="text-xs font-semibold text-drench-green">Health insights</p>
                <div className="rounded-xl bg-white border border-drench-green/10 p-3">
                  <p className="text-sm font-medium">This week</p>
                  <p className="text-xs text-gray-500">12 soaks completed • Gut health focus</p>
                </div>
                <div className="rounded-xl bg-white border border-drench-green/10 p-3">
                  <p className="text-sm font-medium">Recommendation</p>
                  <p className="text-xs text-gray-500">Try Skin Glow mix (Chia + Almond + Raisins)</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
