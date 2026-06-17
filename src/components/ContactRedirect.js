import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

/** /contact → home contact form */
export default function ContactRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate({ pathname: "/", hash: "#contact" }, { replace: true });
  }, [navigate]);

  return null;
}
