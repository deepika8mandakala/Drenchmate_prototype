"use client";

import { motion } from "framer-motion";

export default function FounderStory() {
  return (
    <section id="founder" className="py-20 sm:py-28 bg-drench-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-gray-900"
        >
          Why we built DRENCHMATE
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-gray-600 leading-relaxed"
        >
          We saw people buying almonds, chia, and fenugreek for health—but rarely soaking them. The science is clear: soaking reduces phytic acid, activates enzymes, and unlocks nutrients. We built DRENCHMATE so everyone can get the full benefit of seeds and nuts without the guesswork: AI-powered soaking, smart pairings, and one device that fits into your routine.
        </motion.p>
      </div>
    </section>
  );
}
