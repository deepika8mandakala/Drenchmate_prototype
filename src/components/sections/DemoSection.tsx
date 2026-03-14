"use client";

import { motion } from "framer-motion";
import DeviceSimulator from "@/components/DeviceSimulator";
import Product3D from "@/components/Product3D";
import MobileAppDemo from "@/components/MobileAppDemo";

export default function DemoSection() {
  return (
    <section id="demo" className="py-20 sm:py-28 bg-drench-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl sm:text-4xl font-bold text-gray-900 text-center"
        >
          Demo the Product
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-4 text-center text-gray-600 max-w-2xl mx-auto"
        >
          Run the device simulator, explore the 3D product, and try the mobile app experience.
        </motion.p>
        <div className="mt-16 space-y-12">
          <DeviceSimulator />
          <Product3D />
          <MobileAppDemo />
        </div>
      </div>
    </section>
  );
}
