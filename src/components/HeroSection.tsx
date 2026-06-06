"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // GSAP-free entrance animation using Web Animations API for lightweight
    const section = sectionRef.current;
    if (!section) return;

    const title = section.querySelector(".hero-title");
    const eyebrow = section.querySelector(".hero-eyebrow");
    const sub = section.querySelector(".hero-sub");
    const hint = section.querySelector(".hero-scroll-hint");

    const elements = [eyebrow, title, sub, hint].filter(Boolean) as Element[];
    elements.forEach((el, i) => {
      el.animate(
        [
          { opacity: 0, transform: "translateY(40px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        {
          duration: 1200,
          delay: 400 + i * 250,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "forwards",
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} className="hero-section section-wrap" id="hero">
      <div className="hero-eyebrow">Organic Branding for Growing Companies</div>

      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        OUT<em>GROW</em>
      </motion.h1>

      <motion.p
        className="hero-sub"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        Strategy &bull; Identity &bull; Digital Ecosystems
      </motion.p>

      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
      >
        <span>Scroll to explore</span>
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
}
