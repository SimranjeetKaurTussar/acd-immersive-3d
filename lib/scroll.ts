"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollRigArgs = {
  container: HTMLElement;
  onUpdate: (progress: number) => void;
};

export function setupScrollRig({ container, onUpdate }: ScrollRigArgs) {
  const trigger = ScrollTrigger.create({
    trigger: container,
    start: "top top",
    end: "bottom bottom",
    scrub: 1,
    onUpdate: (self) => onUpdate(self.progress),
  });

  return () => {
    trigger.kill();
  };
}
