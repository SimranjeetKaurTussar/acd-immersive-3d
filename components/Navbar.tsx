"use client";

import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-40"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <div className="glass rounded-full px-4 py-2 text-xs tracking-[0.22em] text-slate-300 md:text-sm">
          ACD — Accurate Code &amp; Design
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button className="glass rounded-full px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20">
            Start a Project
          </button>
          <button className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium transition hover:bg-white/10">
            WhatsApp Us
          </button>
        </div>
      </div>
    </motion.header>
  );
}
