"use client";

import { motion } from "framer-motion";

export default function StickyNav() {
  return (
    <motion.nav
      className="sticky-nav"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <a href="#hero" className="nav-logo">
        OUTGROW
      </a>

      <div className="nav-ticker">
        <span className="ticker-dot" />
        <span>Available for Q3 Projects</span>
      </div>

      <ul className="nav-links">
        <li>
          <a href="#philosophy">Philosophy</a>
        </li>
        <li>
          <a href="#cases">Cases</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </motion.nav>
  );
}
