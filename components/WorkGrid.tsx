"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function WorkGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8" id="work">
      <h3 className="section-title">Selected Work</h3>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => i + 1).map((id) => (
          <motion.article
            key={id}
            whileHover={{ y: -4 }}
            className="glass overflow-hidden rounded-2xl"
          >
            <Image
              src={`/work/${id}.svg`}
              alt={`Work placeholder ${id}`}
              width={1400}
              height={900}
              className="h-auto w-full"
            />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
