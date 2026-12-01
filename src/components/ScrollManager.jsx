import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the section named in the URL hash (e.g. /#work),
// or back to the top when moving to a new page.
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, key]);

  return null;
}
