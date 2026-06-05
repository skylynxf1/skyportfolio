/* ============================================================
   Sky Portfolio — Nav + Hero
   ============================================================ */
const { useState, useEffect, useRef, useCallback } = React;

/* ---------- Floating glass nav ---------- */
function GlassNav({ scrollY }) {
  const scrolled = scrollY > 220;
  return (
    <nav className={'sky-nav' + (scrolled ? ' is-scrolled' : '')}>
      <span className="sky-nav__mark">Sky<span className="dot">.</span></span>
      <div className="sky-nav__links">
        <a href="#work">Selected Works</a>
        <a href="#exploration">Hacking the system</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
}

/* ---------- Hero with layered parallax clouds ---------- */
function Hero({ scrollY }) {
  // clamp scroll so a stale/runaway value can never blow up the layout
  const y = Math.max(0, Math.min(scrollY, 900));
  const fade = Math.max(0, 1 - y / 520);
  return (
    <header className="hero" id="top">
      <div className="hero__sky" />
      <div className="hero__clouds hero__clouds--far"
           style={{ transform: `translateY(${y * 0.08}px)` }} />
      <div className="hero__clouds hero__clouds--mid"
           style={{ transform: `translateY(${y * 0.16}px)` }} />
      <div className="hero__clouds hero__clouds--near"
           style={{ transform: `translateY(${y * 0.28}px)` }} />
      <div className="hero__grain" />

      <div className="hero__content" style={{ opacity: fade }}>
        <div className="hero__eyebrow eyebrow reveal">Portfolio — AI-native builder</div>
        <h1 className="hero__title reveal">
          Hi, I'm <span className="text-iridescent">Sky.</span>
        </h1>
        <p className="hero__sub lede reveal">
          AI-native product builder focused on immersive interfaces,
          intelligent workflows, and shipping fast.
        </p>
        <div className="hero__meta reveal reveal-soft">
          <span>3× Hackathon Winner</span><i>·</i>
          <span>AI Product Builder</span><i>·</i>
          <span>Bellevue College → UW Transfer 2026</span>
        </div>
        <div className="hero__cta reveal reveal-soft">
          <a href="#work" className="btn btn--primary">View Projects <span aria-hidden>→</span></a>
          <a href="#contact" className="btn btn--secondary">Contact</a>
        </div>
      </div>

      <div className="hero__scrollcue" style={{ opacity: fade }}>
        <span className="mono-label">Scroll</span>
        <span className="hero__scrollcue-line" />
      </div>
    </header>
  );
}

Object.assign(window, { GlassNav, Hero });
