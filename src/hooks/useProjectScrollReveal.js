import { useEffect, useRef, useState } from "react";

/**
 * Observes each .project-panel — toggles project-panel--active on scroll
 * and tracks the project most visible in the viewport.
 */
export default function useProjectScrollReveal() {
  const scrollRef = useRef(null);
  const ratiosRef = useRef(new Map());
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root) return undefined;

    const panels = root.querySelectorAll(".project-panel");
    if (!panels.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.dataset.index);
          if (!Number.isNaN(idx)) {
            ratiosRef.current.set(idx, entry.intersectionRatio);
          }
          entry.target.classList.toggle(
            "project-panel--active",
            entry.intersectionRatio >= 0.22
          );
        });

        let bestIdx = 0;
        let bestRatio = 0;
        ratiosRef.current.forEach((ratio, idx) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestIdx = idx;
          }
        });

        if (bestRatio > 0) {
          setActiveIndex(bestIdx);
        }
      },
      {
        threshold: [0, 0.15, 0.25, 0.35, 0.5, 0.65, 0.8, 1],
        rootMargin: "-14% 0px -14% 0px",
      }
    );

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  const scrollToProject = (index) => {
    const panel = scrollRef.current?.querySelector(
      `[data-index="${index}"]`
    );
    panel?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return { scrollRef, activeIndex, scrollToProject };
}
