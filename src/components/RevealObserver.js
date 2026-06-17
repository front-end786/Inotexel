import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Observes .reveal elements after each route change.
 * Runs from App (after ScrollToTop) so scroll position is already at top.
 */
export default function RevealObserver() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => el.classList.remove("reveal--visible"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const startObserving = () => {
      document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    };

    const frameId = requestAnimationFrame(() => {
      requestAnimationFrame(startObserving);
    });

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [pathname, hash]);

  return null;
}
