import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Global scroll restoration: on every route change (excluding hash-only nav),
 * jump to top instantly. Uses Lenis when available so its internal state stays
 * in sync with the actual scroll position.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    const lenis = window.__lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}
