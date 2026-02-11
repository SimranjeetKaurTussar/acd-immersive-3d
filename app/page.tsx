"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Contact } from "@/components/Contact";
import { Gallery } from "@/components/Gallery";
import { Navbar } from "@/components/Navbar";
import { ChaptersOverlay } from "@/components/ChaptersOverlay";
import { SceneHouse, type Vec3State } from "@/components/SceneHouse";
import { WorkGrid } from "@/components/WorkGrid";
import { initLenis } from "@/lib/lenis";
import { setupHouseScroll, type ChapterKeyframe } from "@/lib/scroll";

const chapters = [
  "Vision",
  "Strategy",
  "Design",
  "Development",
  "Launch",
  "Growth",
  "Work + Contact",
];

const chapterKeyframes: ChapterKeyframe[] = [
  { camera: [0, 2.2, 10], target: [0, 1.5, 0], accent: { light: 0.3, rotation: -0.04 } },
  { camera: [7, 2.0, 8], target: [7, 1.5, -1], accent: { light: 0.45, rotation: -0.02 } },
  { camera: [14, 2.1, 6.9], target: [14, 1.6, -1.3], accent: { light: 0.58, rotation: 0.0 } },
  { camera: [21, 2.3, 8], target: [21, 1.6, 0], accent: { light: 0.66, rotation: 0.03 } },
  { camera: [28, 2.0, 7.3], target: [28, 1.5, -1.4], accent: { light: 0.75, rotation: 0.05 } },
  { camera: [35, 2.3, 8.4], target: [35, 1.6, -0.4], accent: { light: 0.86, rotation: 0.07 } },
  { camera: [42, 2.45, 10], target: [42, 1.6, 0.5], accent: { light: 1.0, rotation: 0.1 } },
];

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const pinnedSceneRef = useRef<HTMLDivElement | null>(null);

  const [progress, setProgress] = useState(0);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const cameraPositionRef = useRef<Vec3State>({ x: 0, y: 2.2, z: 10 });
  const cameraTargetRef = useRef<Vec3State>({ x: 0, y: 1.5, z: 0 });
  const accentRef = useRef({ light: 0.3, rotation: -0.04 });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 768px)");

    const updateReduced = () => setReducedMotion(media.matches);
    const updateMobile = () => setIsMobile(mqMobile.matches);

    updateReduced();
    updateMobile();

    media.addEventListener("change", updateReduced);
    mqMobile.addEventListener("change", updateMobile);

    return () => {
      media.removeEventListener("change", updateReduced);
      mqMobile.removeEventListener("change", updateMobile);
    };
  }, []);

  useEffect(() => initLenis(!reducedMotion), [reducedMotion]);

  useEffect(() => {
    if (!scrollContainerRef.current || !pinnedSceneRef.current) return;

    if (reducedMotion) {
      const first = chapterKeyframes[0];
      cameraPositionRef.current = { x: first.camera[0], y: first.camera[1], z: first.camera[2] };
      cameraTargetRef.current = { x: first.target[0], y: first.target[1], z: first.target[2] };
      accentRef.current = {
        light: first.accent?.light ?? 0.3,
        rotation: first.accent?.rotation ?? -0.04,
      };
      return;
    }

    return setupHouseScroll({
      container: scrollContainerRef.current,
      pinTarget: pinnedSceneRef.current,
      keyframes: chapterKeyframes,
      cameraPosition: cameraPositionRef.current,
      cameraTarget: cameraTargetRef.current,
      accent: accentRef.current,
      onProgress: setProgress,
      onChapterChange: setCurrentChapter,
    });
  }, [reducedMotion]);

  const chapterSections = useMemo(
    () => chapters.map((chapter) => <section key={chapter} className="h-screen" aria-label={chapter} />),
    [],
  );

  return (
    <div className="relative text-white">
      <Navbar />

      <section ref={scrollContainerRef} className="relative">
        <div ref={pinnedSceneRef} className="relative h-screen overflow-hidden">
          <SceneHouse
            cameraPositionRef={cameraPositionRef}
            cameraTargetRef={cameraTargetRef}
            accentRef={accentRef}
            isMobile={isMobile}
          />
          {!reducedMotion && (
            <ChaptersOverlay chapters={chapters} currentChapter={currentChapter} progress={progress} />
          )}
        </div>

        {chapterSections}
      </section>

      <main className="relative z-10 bg-gradient-to-b from-transparent via-[#070b14]/95 to-[#070b14]">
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

        <WorkGrid />
        <Gallery />
        <Contact />
      </main>
    </div>
  );
}
