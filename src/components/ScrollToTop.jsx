import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// React Router keeps the old scroll position on navigation, so a new page can open mid-way down.
// Reset to the top on link clicks; leave back/forward to the browser and #anchors to their target.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType === "POP" || hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);

  return null;
}
