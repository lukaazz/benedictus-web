import { useEffect } from "react";

export default function ImageReveal() {
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>("[data-image-stage]");
    const runway = stage?.querySelector<HTMLElement>("[data-reveal-runway]");
    if (!stage || !runway) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewport = window.visualViewport;
    let frame: number | null = null;

    const update = () => {
      frame = null;
      const { top, height } = runway.getBoundingClientRect();
      const transitionDistance = Math.max(1, height - window.innerHeight);
      const distanceScrolled = Math.max(0, -top);
      const progress = reducedMotion.matches
        ? Number(top <= 0)
        : Math.min(1, distanceScrolled / transitionDistance);

      // A fractional viewport can leave less than a pixel at the end of a scroll.
      const veil = 1 - progress < 1 / transitionDistance ? 0 : 1 - progress;
      stage.style.setProperty("--art-veil", String(veil));
    };

    const schedule = () => {
      frame ??= window.requestAnimationFrame(update);
    };

    const layout = new ResizeObserver(schedule);
    layout.observe(stage);
    reducedMotion.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    viewport?.addEventListener("resize", schedule);
    update();

    return () => {
      if (frame !== null) window.cancelAnimationFrame(frame);
      layout.disconnect();
      reducedMotion.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      viewport?.removeEventListener("resize", schedule);
    };
  }, []);

  return null;
}
