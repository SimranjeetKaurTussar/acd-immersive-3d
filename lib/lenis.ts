import Lenis from "lenis";

export function initLenis(enabled: boolean) {
  if (!enabled) {
    return () => undefined;
  }

  const lenis = new Lenis({
    smoothWheel: true,
    duration: 1.05,
    touchMultiplier: 1.1,
  });

  let rafId = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  };

  rafId = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(rafId);
    lenis.destroy();
  };
}
