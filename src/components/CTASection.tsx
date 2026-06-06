"use client";

import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="cta-section section-wrap" id="contact">
      <motion.div
        className="cta-label"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        Let&apos;s Build Together
      </motion.div>

      <motion.a
        href="tel:+16105579515"
        className="cta-phone"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        +1 610 557 9515
      </motion.a>

      <motion.div
        className="cta-divider"
        initial={{ opacity: 0, scaleY: 0 }}
        whileInView={{ opacity: 1, scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
      />

      <motion.a
        href="mailto:welcome@outgrow.co"
        className="cta-email"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        welcome@outgrow.co
      </motion.a>

      {/* Social links footer */}
      <footer className="site-footer" style={{ marginTop: "8rem", width: "100%" }}>
        <div className="footer-brand">OUTGROW</div>
        <ul className="footer-links">
          <li>
            <a href="https://behance.net" target="_blank" rel="noopener noreferrer">
              Behance
            </a>
          </li>
          <li>
            <a href="https://t.me" target="_blank" rel="noopener noreferrer">
              Telegram
            </a>
          </li>
          <li>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </li>
        </ul>
        <div className="footer-copy">&copy; 2025 Outgrow. All rights reserved.</div>
      </footer>
    </section>
  );
}
