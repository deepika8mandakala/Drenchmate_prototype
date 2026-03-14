"use client";

import { motion } from "framer-motion";

const points = [
  "Soaking times vary widely—nuts need 8+ hours, chia 30 minutes. Most people guess or skip.",
  "Phytic acid in unsoaked seeds blocks mineral absorption. You eat the calories without the benefits.",
  "No single source tells you what to soak, for how long, or which combinations support your goals.",
];

export default function Problem() {
  return (
    <section id="problem" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          The problem with seeds & nuts
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center text-gray-600 max-w-2xl mx-auto"
        >
          Billions eat seeds and nuts for health—but most never soak them. The result: locked nutrients and missed benefits.
        </motion.p>
        <div className="mt-16 grid sm:grid-cols-3 gap-8">
          {points.map((text, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="p-6 rounded-2xl bg-drench-cream border border-drench-green/10"
            >
              <div className="w-10 h-10 rounded-full bg-drench-green/10 flex items-center justify-center text-drench-green font-display font-semibold">
                {i + 1}
              </div>
              <p className="mt-4 text-gray-700">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
