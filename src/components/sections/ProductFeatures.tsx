"use client";

import { motion } from "framer-motion";

const features = [
  { title: "Seed storage compartments", desc: "Dedicated slots for different seeds and spices." },
  { title: "Water reservoir", desc: "Controlled water dispensing for consistent soaking." },
  { title: "Soaking chamber", desc: "Food-safe, easy-clean soaking trays." },
  { title: "Dispensing tray", desc: "Ready-to-eat soaked seeds, drained and ready." },
  { title: "Touch display", desc: "Select seeds, set schedule, view recommendations." },
];

export default function ProductFeatures() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          Product features
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center text-gray-600 max-w-2xl mx-auto"
        >
          Hardware designed for precision and ease—from storage to soak to serve.
        </motion.p>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              className="flex gap-4 p-6 rounded-2xl bg-drench-cream border border-drench-green/10"
            >
              <div className="w-12 h-12 rounded-xl bg-drench-green/10 flex items-center justify-center text-drench-green font-display font-semibold shrink-0">
                {i + 1}
              </div>
              <div>
                <h3 className="font-display font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-1 text-gray-600 text-sm">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
