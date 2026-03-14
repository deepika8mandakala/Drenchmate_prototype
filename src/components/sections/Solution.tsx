"use client";

import { motion } from "framer-motion";

export default function Solution() {
  return (
    <section id="solution" className="py-20 sm:py-28 bg-drench-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          One device. AI-optimized soaking.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center text-gray-600 max-w-2xl mx-auto"
        >
          DRENCHMATE combines smart hardware with an AI nutrition engine: select your seeds, set your goal, and get perfectly soaked, nutrient-ready food on schedule.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {[
            { title: "Optimal soak times", desc: "AI calculates duration per seed type for reduced phytic acid and better digestion." },
            { title: "Smart pairings", desc: "Goal-based combinations: gut health, energy, skin, hair, immunity." },
            { title: "Schedule & remind", desc: "Set soaking the night before; get a notification when it’s ready." },
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-drench-green/10 shadow-sm">
              <h3 className="font-display font-semibold text-drench-green">{item.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
