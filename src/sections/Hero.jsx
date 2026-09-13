// src/sections/Hero.jsx

import "../styles/hero.css";

const STACK_TAGS = ["React", "JavaScript", "Tailwind CSS", "Framer Motion", "Node.js"];

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" className="hero">

      <div className="hero-content">
        <div className="hero-layout">

          {/* ── LEFT — text ─────────────────────────────── */}
          <div className="hero-text">

            {/* Availability status */}
            <div className="hero-status" aria-label="Currently available for work">
              <span className="hero-status-dot" aria-hidden="true" />
              <span className="hero-status-text">Available for work</span>
            </div>

            {/* Headline */}
            <h1 className="hero-headline">
              Frontend
              <br />
              <span className="hero-headline-accent">Developer.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle">
              Focused on building{" "}
              <strong>modern, responsive, and high-performance</strong> web
              applications using React. Currently expanding into fullstack
              development with Node.js and Express.
            </p>

            {/* CTAs */}
            <div className="hero-actions">
              <button
                className="hero-btn-primary"
                onClick={scrollToProjects}
                aria-label="View my projects"
              >
                View my work
                <span aria-hidden="true">→</span>
              </button>
              <button
                className="hero-btn-secondary"
                onClick={scrollToContact}
                aria-label="Get in touch"
              >
                Get in touch
              </button>
            </div>

            {/* Stack tags */}
            <div className="hero-stack" aria-label="Core technologies">
              <span className="hero-stack-label">Stack</span>
              {STACK_TAGS.map((tag) => (
                <span key={tag} className="hero-tag">{tag}</span>
              ))}
            </div>
          </div>

          {/* ── RIGHT — profile photo ────────────────────── */}
          <div className="hero-photo-wrapper" aria-hidden="true">
            <div className="hero-photo-frame">
              <img
                src="/images/profile.png"
                alt="Testimony Abiola — Frontend Developer"
                className="hero-photo"
                loading="eager"
                draggable="false"
              />
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}