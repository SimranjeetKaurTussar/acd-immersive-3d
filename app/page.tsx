"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Contact } from "@/components/Contact";
import { Gallery } from "@/components/Gallery";
import { Navbar } from "@/components/Navbar";
import { ChaptersOverlay } from "@/components/ChaptersOverlay";
import { SceneHouse } from "@/components/SceneHouse";
import { WorkGrid } from "@/components/WorkGrid";
import { initLenis } from "@/lib/lenis";
import { setupScrollRig } from "@/lib/scroll";

const chapters = [
  "Vision",
  "Strategy",
  "Design",
  "Development",
  "Launch",
  "Growth",
  "Work + Contact",
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => initLenis(!reducedMotion), [reducedMotion]);

  useEffect(() => {
    if (!containerRef.current || reducedMotion) return;
    return setupScrollRig({
      container: containerRef.current,
      onUpdate: setProgress,
    });
  }, [reducedMotion]);

  const activeIndex = useMemo(() => Math.min(6, Math.round(progress * 6)), [progress]);

  return (
    <div ref={containerRef} className="relative min-h-[750vh] text-white">
      <Navbar />
      <SceneHouse progress={progress} reducedMotion={reducedMotion} />

      {!reducedMotion && <ChaptersOverlay chapters={chapters} activeIndex={activeIndex} />}

      <main className="relative z-10">
        <section className="mx-auto flex min-h-screen max-w-7xl items-center px-4 pt-28 pb-20 md:px-8">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Accurate code. Thoughtful design.</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Websites that look premium and convert.
            </h1>
            <p className="max-w-2xl text-base text-slate-300 md:text-lg">
              We help startups and modern businesses design, build, and launch fast—without
              compromising quality.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900">
                Start a Project
              </button>
              <button className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold">
                WhatsApp Us
              </button>
            </div>
          </div>
          <div className="ml-auto hidden max-w-md lg:block">
            <Image
              src="/hero-poster.svg"
              alt="Hero Poster"
              width={1920}
              height={1080}
              className="glass rounded-2xl"
              priority
            />
          </div>
        </section>

        {chapters.map((chapter) => (
          <section key={chapter} className="min-h-screen" aria-label={chapter} />
        ))}

        <WorkGrid />
        <Gallery />
        <Contact />
      </main>
    </div>
  );
}
