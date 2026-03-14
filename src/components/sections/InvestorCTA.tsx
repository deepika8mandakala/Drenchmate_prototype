"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function InvestorCTA() {
  return (
    <section id="cta" className="py-20 sm:py-28 bg-drench-green">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-white"
        >
          Join us in redefining smart nutrition
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-drench-cream/90"
        >
          We are building the future of at-home seed and nut soaking—hardware, AI, and a daily habit that actually delivers on the promise of &quot;eat healthy.&quot;
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="#demo"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-drench-gold text-gray-900 font-semibold hover:bg-drench-gold-light transition-colors"
          >
            Demo the Product
          </Link>
          <a
            href="mailto:hello@drenchmate.com"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-white text-white font-semibold hover:bg-white/10 transition-colors"
          >
            Get in touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
