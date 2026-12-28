"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const NAVBAR_OFFSET = -76;

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchPrimary = window.matchMedia("(pointer: coarse)").matches;

    // Keep native hardware scrolling on mobile phones & for reduced-motion users
    if (prefersReducedMotion || isTouchPrimary) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Pause Lenis automatically whenever ReelsShowcase or PopPhotoCard locks body scroll
    const syncBodyScrollLock = () => {
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const bodyObserver = new MutationObserver(syncBodyScrollLock);
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });
    syncBodyScrollLock();

    // Smoothly scroll same-page anchor links (#reels, #hero-main, /#reels) with navbar offset
    const handleAnchorClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const anchor = targetEl?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      let hash = "";
      if (href.startsWith("#") && href.length > 1) {
        hash = href;
      } else if (href.startsWith("/#") && window.location.pathname === "/") {
        hash = href.slice(1);
      } else {
        return;
      }

      const section = document.querySelector<HTMLElement>(hash);
      if (!section) return;

      e.preventDefault();
      lenis.scrollTo(section, { offset: NAVBAR_OFFSET });
      window.history.replaceState(null, "", hash);
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      bodyObserver.disconnect();
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync scroll position on Next.js App Router navigation (supports cross-page /#reels jumps)
  useEffect(() => {
    const hash = window.location.hash;

    if (hash && hash.length > 1) {
      const frame = requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(hash);
        if (!target) return;

        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: NAVBAR_OFFSET });
        } else {
          const top =
            target.getBoundingClientRect().top + window.scrollY + NAVBAR_OFFSET;
          window.scrollTo({ top, behavior: "auto" });
        }
      });

      return () => cancelAnimationFrame(frame);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return <>{children}</>;
}