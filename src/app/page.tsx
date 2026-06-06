"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useMouseParallax } from "@/hooks/useMouseParallax";
import { useMobileDetect } from "@/hooks/useMobileDetect";

import StickyNav from "@/components/StickyNav";
import HeroSection from "@/components/HeroSection";
import PhilosophySection from "@/components/PhilosophySection";
import ShowcaseGrid from "@/components/ShowcaseGrid";
import CTASection from "@/components/CTASection";
import StickyPillCTA from "@/components/StickyPillCTA";
import HUDOverlay from "@/components/HUDOverlay";
import FocusLens from "@/components/FocusLens";

// Lazy-load the heavy WebGL canvas
const WebGLCanvas = dynamic(() => import("@/components/WebGLCanvas"), {
  ssr: false,
});

export default function Home() {
  const scrollProgress = useScrollProgress();
  const mouse = useMouseParallax();
  const { isMobile, prefersReducedMotion } = useMobileDetect();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return a layout-shift-free fallback structure during server rendering & initial hydration
    return (
      <>
        <div className="mobile-bg" />
        <div className="noise-overlay" />
        <div className="main-wrapper">
          <main>
            <HeroSection />
          </main>
        </div>
      </>
    );
  }

  const showWebGL = !isMobile && !prefersReducedMotion;

  return (
    <>
      {/* ─── Background layer ─────────────────── */}
      {showWebGL ? (
        <WebGLCanvas
          scrollProgress={scrollProgress}
          mouseX={mouse.x}
          mouseY={mouse.y}
        />
      ) : (
        <div className="mobile-bg" />
      )}

      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* ─── HUD Overlay ──────────────────────── */}
      {!isMobile && <HUDOverlay mouseX={mouse.x} mouseY={mouse.y} />}

      {/* ─── Custom cursor (desktop only) ─────── */}
      {!isMobile && <FocusLens />}

      {/* ─── Sticky UI elements ───────────────── */}
      <StickyNav />
      <StickyPillCTA scrollProgress={scrollProgress} />

      {/* ─── Content sections ─────────────────── */}
      <div className="main-wrapper">
        <main>
          <HeroSection />
          <PhilosophySection />
          <ShowcaseGrid />
          <CTASection />
        </main>
      </div>
    </>
  );
}
