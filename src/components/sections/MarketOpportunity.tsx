"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "Health-conscious consumers", desc: "Growing demand for functional foods and soaked nuts/seeds." },
  { value: "Indian & global market", desc: "Spices and superfoods are staples; soaking is under-served." },
  { value: "Smart home + wellness", desc: "Convergence of IoT and nutrition creates new category." },
];

export default function MarketOpportunity() {
  return (
    <section id="market" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          Market opportunity
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center text-gray-600 max-w-2xl mx-auto"
        >
          The intersection of smart appliances, AI, and evidence-based nutrition is ripe for a category-defining product.
        </motion.p>
        <div className="mt-16 grid sm:grid-cols-3 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
              className="text-center p-6 rounded-2xl bg-drench-cream border border-drench-green/10"
            >
              <h3 className="font-display font-semibold text-drench-green">{s.value}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
