"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "#problem", label: "Problem" },
    { href: "#solution", label: "Solution" },
    { href: "#features", label: "Features" },
    { href: "#ai-engine", label: "AI Engine" },
    { href: "#demo", label: "Simulator" },
    { href: "#seed-library", label: "Seed Library" },
    { href: "#demo", label: "Demo" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-drench-cream/90 backdrop-blur-md border-b border-drench-green/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-20">
        <Link href="/" className="font-display font-semibold text-xl text-drench-green">
          DRENCHMATE
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-drench-green transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="#demo"
            className="px-4 py-2 rounded-full bg-drench-green text-white text-sm font-medium hover:bg-drench-green-dark transition-colors"
          >
            Demo the Product
          </a>
        </nav>
        <button
          type="button"
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6 text-drench-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-drench-green/10 bg-drench-cream"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="py-2 text-gray-600 hover:text-drench-green"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="#demo"
                className="mt-2 py-3 rounded-lg bg-drench-green text-white text-center font-medium"
                onClick={() => setOpen(false)}
              >
                Demo the Product
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
