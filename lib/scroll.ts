"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Vec3State } from "@/components/SceneHouse";

gsap.registerPlugin(ScrollTrigger);

export type ChapterKeyframe = {
  camera: [number, number, number];
  target: [number, number, number];
  accent?: {
    light?: number;
    rotation?: number;
  };
};

type SetupHouseScrollArgs = {
  container: HTMLElement;
  pinTarget: HTMLElement;
  keyframes: ChapterKeyframe[];
  cameraPosition: Vec3State;
  cameraTarget: Vec3State;
  accent: { light: number; rotation: number };
  onProgress: (progress: number) => void;
  onChapterChange: (index: number) => void;
};

export function setupHouseScroll({
  container,
  pinTarget,
  keyframes,
  cameraPosition,
  cameraTarget,
  accent,
  onProgress,
  onChapterChange,
}: SetupHouseScrollArgs) {
  let currentChapter = 0;

  const timeline = gsap.timeline({
    defaults: { ease: "none", duration: 1 },
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: `+=${window.innerHeight * (keyframes.length + 1)}`,
      pin: pinTarget,
      scrub: true,
      markers: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        onProgress(self.progress);
        const next = Math.min(
          keyframes.length - 1,
          Math.floor(self.progress * keyframes.length),
        );
        if (next !== currentChapter) {
          currentChapter = next;
          console.log(`[ACD] Chapter changed -> ${currentChapter + 1}`);
          onChapterChange(currentChapter);
        }
      },
    },
  });

  keyframes.forEach((frame, idx) => {
    const label = `chapter-${idx}`;
    timeline.addLabel(label);
    timeline.to(cameraPosition, {
      x: frame.camera[0],
      y: frame.camera[1],
      z: frame.camera[2],
    }, label);
    timeline.to(cameraTarget, {
      x: frame.target[0],
      y: frame.target[1],
      z: frame.target[2],
    }, label);
    timeline.to(
      accent,
      {
        light: frame.accent?.light ?? accent.light,
        rotation: frame.accent?.rotation ?? accent.rotation,
      },
      label,
    );
  });

  return () => {
    timeline.scrollTrigger?.kill();
    timeline.kill();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}
