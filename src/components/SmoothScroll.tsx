"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let instance: Lenis | null = null;

    const setup = () => {
      if (instance) {
        instance.destroy();
        instance = null;
        lenisRef.current = null;
      }

      if (mediaReduced.matches) return;

      instance = new Lenis({
        autoRaf: true,
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        syncTouch: false,
        anchors: true,
      });
      lenisRef.current = instance;
    };

    setup();
    mediaReduced.addEventListener("change", setup);

    const handleScrollLock = (event: Event) => {
      const locked = Boolean((event as CustomEvent<{ locked?: boolean }>).detail?.locked);
      if (!lenisRef.current) return;
      if (locked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    };

    window.addEventListener("fwa-scroll-lock", handleScrollLock);

    return () => {
      window.removeEventListener("fwa-scroll-lock", handleScrollLock);
      mediaReduced.removeEventListener("change", setup);
      if (instance) {
        instance.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  // Reset scroll position to top cleanly on client route transitions (unless linking to a hash)
  useEffect(() => {
    if (window.location.hash) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
