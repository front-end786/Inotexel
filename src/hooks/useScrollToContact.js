import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/** Home par form tak scroll; doosri page se Home + #contact */
export default function useScrollToContact() {
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (e) => {
      e?.preventDefault?.();

      const scrollToForm = () => {
        const el = document.getElementById("contact");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
        if (window.location.pathname === "/") {
          window.history.replaceState(null, "", "/#contact");
        }
      };

      if (location.pathname === "/") {
        scrollToForm();
      } else {
        navigate({ pathname: "/", hash: "#contact" });
      }
    },
    [location.pathname, navigate]
  );
}
