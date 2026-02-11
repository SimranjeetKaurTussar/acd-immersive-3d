"use client";

import { motion } from "framer-motion";
import { popIn, riseBlur, staggerContainer } from "@/lib/motion";

type ChaptersOverlayProps = {
  chapters: string[];
  currentChapter: number;
  progress: number;
};

const services = [
  "UI/UX",
  "Next.js Websites",
  "Webflow Builds",
  "Landing Pages",
  "Speed & SEO",
  "Maintenance",
];

export function ChaptersOverlay({
  chapters,
  currentChapter,
  progress,
}: ChaptersOverlayProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4">
      <motion.div
        key={currentChapter}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="noise glass w-full max-w-3xl rounded-3xl p-6 md:p-10"
      >
        <motion.p variants={riseBlur} className="text-xs uppercase tracking-[0.3em] text-cyan-200">
          Chapter {currentChapter + 1} / {chapters.length}
        </motion.p>
        <motion.h2 variants={riseBlur} className="mt-3 text-3xl font-semibold md:text-5xl">
          {chapters[currentChapter]}
        </motion.h2>
        <motion.p variants={riseBlur} className="mt-4 max-w-2xl text-sm text-slate-300 md:text-base">
          Process steps: Discover → Design → Build → Launch → Grow
        </motion.p>

        <motion.div variants={staggerContainer} className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          {services.map((service) => (
            <motion.div
              key={service}
              variants={popIn}
              className="rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs text-slate-100 md:text-sm"
            >
              {service}
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-cyan-300/90" style={{ width: `${progress * 100}%` }} />
        </div>
      </motion.div>
    </div>
  );
}
