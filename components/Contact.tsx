"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Contact() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 md:px-8" id="contact">
      <div className="glass rounded-3xl p-6 md:p-10">
        <h3 className="section-title">Work + Contact</h3>
        <p className="mt-3 max-w-2xl text-slate-300">
          We help startups and modern businesses design, build, and launch fast—without
          compromising quality.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {Array.from({ length: 4 }, (_, i) => i + 1).map((id) => (
            <motion.div
              key={id}
              whileHover={{ y: -3 }}
              className="overflow-hidden rounded-full border border-white/20"
            >
              <Image src={`/avatars/a${id}.svg`} alt={`Avatar ${id}`} width={64} height={64} />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
            Start a Project
          </button>
          <button className="rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            WhatsApp Us
          </button>
        </div>
      </div>
    </section>
  );
}
