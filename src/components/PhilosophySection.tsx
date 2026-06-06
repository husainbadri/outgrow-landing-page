"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "-30%" });
  const stepARef = useRef<HTMLDivElement>(null);
  const stepBRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
          }
        });
      },
      { threshold: 0.5 }
    );

    const steps = sectionRef.current.querySelectorAll(".phil-step");
    steps.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="philosophy-section section-wrap"
      id="philosophy"
    >
      <div className="philosophy-inner">
        <div className="philosophy-text">
          {/* HUD Circle */}
          <motion.div
            className="hud-circle"
            animate={{
              opacity: isInView ? 0.15 : 0,
              scale: isInView ? 1 : 0.8,
            }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {/* Step A */}
          <motion.div
            ref={stepARef}
            className="phil-step"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-20%" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="phil-quote">
              People perceive a brand as part of their{" "}
              <em>surrounding environment</em>. We design ecosystems, not just
              logos.
            </p>
          </motion.div>

          {/* Step B */}
          <motion.div
            ref={stepBRef}
            className="phil-step"
            style={{ marginTop: "8rem" }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-20%" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p
              className="phil-quote"
              style={{ fontSize: "clamp(1.2rem, 2.5vw, 2rem)" }}
            >
              A brand is not what you build —<br />
              it&apos;s the <em>ecosystem</em> you cultivate.
            </p>
          </motion.div>

          {/* Ecosystem Nodes */}
          <motion.div
            className="ecosystem-nodes"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, margin: "-30%" }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <div className="enode top-left">Strategy</div>
            <div className="enode top-right">Identity</div>
            <div className="enode bot-left">Experience</div>
            <div className="enode bot-right">Growth</div>
          </motion.div>
        </div>

        {/* Grid overlay lines */}
        <motion.svg
          className="phil-grid"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.06 }}
          viewport={{ once: false, margin: "-20%" }}
          transition={{ duration: 1.5 }}
        >
          <line x1="50" y1="0" x2="50" y2="100" stroke="white" strokeWidth="0.15" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="white" strokeWidth="0.15" />
        </motion.svg>
      </div>
    </section>
  );
}
