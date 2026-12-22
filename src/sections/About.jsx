// src/sections/About.jsx

import { useEffect, useRef } from "react";
import "../styles/about.css";

/* ─── Data ──────────────────────────────────────────────────── */
const PHILOSOPHY_CARDS = [
  {
    icon: "⬡",
    title: "Simplicity first",
    desc: "Clean, purposeful interfaces over visual noise.",
  },
  {
    icon: "◎",
    title: "Performance minded",
    desc: "Every decision considers speed and responsiveness.",
  },
  {
    icon: "⊹",
    title: "Detail oriented",
    desc: "Typography, spacing, and micro-interactions matter.",
  },
  {
    icon: "↗",
    title: "Business focused",
    desc: "Interfaces built around real workflows and real users.",
  },
];

/* ── UPDATED paragraphs ── */
const PARAGRAPHS = [
  {
    text: (
      <>
        I am a frontend developer with 3+ years of hands-on experience
        building <strong>modern, responsive web applications</strong> with
        React.js, Next.js and JavaScript, connected to real data through
        REST APIs.
      </>
    ),
    featured: true,
  },
  {
    text: "I build interfaces for B2B platforms, partner portals, dashboards and booking and transaction workflows, where clear steps and clean feedback matter as much as how the page looks.",
    featured: false,
  },
  {
    text: "My approach is simplicity first, with reusable components, clean frontend architecture, performance and accessibility, so every product works well on every device and stays easy to grow.",
    featured: false,
  },
  {
    text: "Alongside React and Next.js, I work with Tailwind CSS, Bootstrap and Material UI, and I use Node.js fundamentals when an interface needs to connect cleanly to backend services.",
    featured: false,
  },
];

/* ─── Scroll reveal hook ────────────────────────────────────── */
function useReveal(rootMargin = "-60px") {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);
  return ref;
}

/* ─── Component ─────────────────────────────────────────────── */
export default function About() {
  const leftRef   = useReveal();
  const rightRef  = useReveal();
  const statusRef = useReveal();

  return (
    <section id="about" className="about">
      <div className="about-inner">

        {/* LEFT */}
        <div className="about-left about-reveal" ref={leftRef}>
          <span className="about-label">01 — About me</span>

          {/* ── UPDATED headline ── */}
          <h2 className="about-headline">
            Building digital<br />
            experiences <em>that</em><br />
            solve real problems.
          </h2>

          <div className="about-cards">
            {PHILOSOPHY_CARDS.map((card, i) => (
              <div
                className="about-card"
                key={card.title}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="about-card-icon" aria-hidden="true">
                  {card.icon}
                </div>
                <div className="about-card-body">
                  <span className="about-card-title">{card.title}</span>
                  <span className="about-card-desc">{card.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="about-right">
          <div className="about-paragraphs about-reveal" ref={rightRef}>
            {PARAGRAPHS.map((p, i) => (
              <p
                key={i}
                className={`about-para${p.featured ? " featured" : ""}`}
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                {p.text}
              </p>
            ))}
          </div>

          <hr className="about-rule" />

          {/* ── UPDATED status card ── */}
          <div className="about-status about-reveal" ref={statusRef}>
            <div className="about-status-left">
              <span className="about-status-dot" aria-hidden="true" />
              <div className="about-status-text">
                <span className="about-status-title">Currently building</span>
                <span className="about-status-sub">
                  Frontend Developer specialising in React.js, Next.js and
                  JavaScript, open to remote roles and product teams
                </span>
              </div>
            </div>
            <span className="about-status-badge">Open to work</span>
          </div>
        </div>

      </div>
    </section>
  );
}
