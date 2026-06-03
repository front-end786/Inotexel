import { useLocation } from "react-router-dom";
import usePageTitle from "../hooks/usePageTitle";

/** Updates document.title on every route change */
export default function DocumentTitle() {
  const { pathname } = useLocation();
  usePageTitle(pathname);
  return null;
}
