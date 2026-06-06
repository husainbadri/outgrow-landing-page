"use client";

import { useEffect, useState } from "react";

export function useMobileDetect() {
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile =
        window.innerWidth < 768 ||
        /Android|iPhone|iPad|iPod|Opera Mini/i.test(navigator.userAgent);
      setIsMobile(mobile);
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);
    motionQuery.addEventListener("change", (e) =>
      setPrefersReducedMotion(e.matches)
    );

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return { isMobile, prefersReducedMotion };
}
