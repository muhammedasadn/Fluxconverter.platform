"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks whether an element is within or near the viewport so WebGL shaders
 * pause their requestAnimationFrame loop when scrolled off-screen.
 */
export function useInViewPause(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "150px"
): boolean {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return isVisible;
}
