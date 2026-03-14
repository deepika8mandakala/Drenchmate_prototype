"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-b from-drench-green/5 to-transparent" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-drench-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-drench-green/10 rounded-full blur-3xl" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display text-drench-gold font-medium tracking-widest uppercase text-sm mb-4"
        >
          Smart Soaking for a Healthier You
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight"
        >
          DRENCHMATE
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto"
        >
          The AI-powered smart appliance that optimizes soaking for seeds, nuts, and spices—unlocking nutrients and transforming how you eat.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="#demo"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-drench-green text-white font-semibold hover:bg-drench-green-dark transition-colors shadow-lg shadow-drench-green/20"
          >
            Demo the Product
          </Link>
          <Link
            href="#ai-engine"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-drench-green text-drench-green font-semibold hover:bg-drench-green/5 transition-colors"
          >
            Try AI Calculator
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
