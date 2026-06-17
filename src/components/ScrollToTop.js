import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/** Har nayi page par scroll top — #contact par form tak scroll rehne do */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (hash === "#contact") return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
