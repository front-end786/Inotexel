import { useEffect } from "react";

const BRAND = "InoTexel";

/** Page-specific titles — shown in browser tab & search results */
export const PAGE_TITLES = {
  "/": `AI Software & Digital Innovation Studio | ${BRAND}`,
  "/services": `Web, Mobile, AI & Cloud Development | ${BRAND}`,
  "/projects": `Portfolio — AI Products & Client Work | ${BRAND}`,
  "/careers": `Careers — Join Our Innovation Team | ${BRAND}`,
  "/contact": `Contact Us — Let's Build Together | ${BRAND}`,
  "/home-alt": `Innovation & Texture — Digital Studio | ${BRAND}`,
};

const DEFAULT_TITLE = `Building Intelligent Digital Products | ${BRAND}`;

export default function usePageTitle(pathname) {
  useEffect(() => {
    document.title = PAGE_TITLES[pathname] ?? DEFAULT_TITLE;
  }, [pathname]);
}
