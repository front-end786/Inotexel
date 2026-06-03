import { useEffect } from "react";

/**
 * useReveal — auto-observes every element with class "reveal" on the page.
 * When an element enters the viewport it gets "reveal--visible" added,
 * triggering the CSS fade-up animation defined in index.css.
 */
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target); // fire only once per element
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
