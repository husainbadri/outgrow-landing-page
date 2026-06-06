"use client";

import { motion } from "framer-motion";

interface StickyPillCTAProps {
  scrollProgress: number;
}

export default function StickyPillCTA({ scrollProgress }: StickyPillCTAProps) {
  // Progress ring: circumference of circle
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - scrollProgress);

  return (
    <motion.div
      className="sticky-pill"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 2, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href="#cases" className="pill-btn" style={{ textDecoration: "none" }}>
        Cases
      </a>
      <div className="pill-divider" />
      <div className="progress-ring-wrap">
        <a
          href="#contact"
          className="pill-btn primary"
          style={{ textDecoration: "none" }}
        >
          Apply Now
        </a>
        <svg
          className="progress-ring"
          viewBox="0 0 50 50"
          style={{
            width: "calc(100% + 6px)",
            height: "calc(100% + 6px)",
          }}
        >
          <circle
            cx="25"
            cy="25"
            r={radius}
            fill="none"
            stroke="rgba(232,197,71,0.35)"
            strokeWidth="1.5"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            transform="rotate(-90 25 25)"
            style={{ transition: "stroke-dashoffset 0.15s ease" }}
          />
        </svg>
      </div>
    </motion.div>
  );
}
