"use client";

import { motion } from "framer-motion";
import SoakingCalculator from "@/components/SoakingCalculator";
import SeedPairing from "@/components/SeedPairing";
import HealthRecommendations from "@/components/HealthRecommendations";

export default function AIEngineSection() {
  return (
    <section id="ai-engine" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          AI Engine
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center text-gray-600 max-w-2xl mx-auto"
        >
          Try the recommendation engine: soaking calculator, seed pairing, and health-based daily recipes.
        </motion.p>
        <div className="mt-16 space-y-12">
          <SoakingCalculator />
          <SeedPairing />
          <HealthRecommendations />
        </div>
      </div>
    </section>
  );
}
