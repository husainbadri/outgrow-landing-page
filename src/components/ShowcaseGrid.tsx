"use client";

import { motion } from "framer-motion";

const CASES = [
  {
    num: "01",
    title: "HELIX",
    tags: ["Fintech", "B2B"],
    gradient: "linear-gradient(135deg, #E8C547 0%, #E87A8B 100%)",
    desc: "Complete brand ecosystem for a next-gen financial platform.",
  },
  {
    num: "02",
    title: "HUMANICA",
    tags: ["HR Tech", "SaaS"],
    gradient: "linear-gradient(135deg, #E87A8B 0%, #47C5D4 100%)",
    desc: "Identity system for a human-centered AI company.",
  },
  {
    num: "03",
    title: "CRYPTO\u200BCOPY",
    tags: ["Web3", "Content"],
    gradient: "linear-gradient(135deg, #47C5D4 0%, #2A7A5E 100%)",
    desc: "Brand narrative and visual language for Web3 content.",
  },
  {
    num: "04",
    title: "SLEEPTERY",
    tags: ["DTC", "Wellness"],
    gradient: "linear-gradient(135deg, #2A7A5E 0%, #E8C547 100%)",
    desc: "Organic product branding for a luxury sleep brand.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: i * 0.15,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export default function ShowcaseGrid() {
  return (
    <section className="showcase-section section-wrap" id="cases">
      <div className="showcase-header">
        <div>
          <div className="showcase-label">Selected Work</div>
          <h2 className="showcase-title">
            Recent case <br />
            studies
          </h2>
        </div>
        <div className="showcase-label">{CASES.length} Projects</div>
      </div>

      <div className="showcase-grid">
        {CASES.map((c, i) => (
          <motion.article
            key={c.num}
            className="case-card"
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-10%" }}
            variants={cardVariants}
          >
            <div className="card-visual">
              <div
                className="card-gradient"
                style={{ background: c.gradient }}
              />
            </div>
            <div className="card-inner">
              <div className="card-num">{c.num}</div>
              <div>
                <h3 className="card-title">{c.title}</h3>
                <p
                  style={{
                    fontSize: "0.7rem",
                    color: "rgba(255,255,255,0.3)",
                    marginTop: "0.75rem",
                    letterSpacing: "0.05em",
                    lineHeight: 1.5,
                  }}
                >
                  {c.desc}
                </p>
              </div>
              <div className="card-meta">
                <div className="card-tags">
                  {c.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="card-arrow">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <path
                      d="M2 10L10 2M10 2H4M10 2V8"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
