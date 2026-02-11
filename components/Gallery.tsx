"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function Gallery() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 md:px-8" id="gallery">
      <h3 className="section-title">Studio Gallery</h3>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((id) => (
          <motion.div
            key={id}
            whileHover={{ scale: 1.02 }}
            className="glass overflow-hidden rounded-xl"
          >
            <Image
              src={`/gallery/${id}.svg`}
              alt={`Gallery placeholder ${id}`}
              width={1200}
              height={900}
              className="h-auto w-full"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
