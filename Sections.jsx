/* ============================================================
   Sky Portfolio — Hackathon, Exploration, Education, About, CTA
   ============================================================ */

/* ---------- Hackathon banner ---------- */
function HackathonBanner() {
  return (
    <section className="hackathon">
      <div className="hackathon__haze" />
      <div className="hackathon__inner reveal">
        <h2 className="hackathon__big">3× Hackathon Winner</h2>
        <p className="hackathon__sub">3 for 3.</p>
      </div>
    </section>
  );
}

/* ---------- Scaylor / Automata: how I got in ---------- */
function ProductExploration() {
  return (
    <section className="scaylor" id="exploration">
      <div className="scaylor__head reveal">
        <div className="eyebrow">How I got in</div>
        <h2 className="h2">The Scaylor story.</h2>
      </div>

      <div className="scaylor__grid">
        <a className="scaylor__card scaylor__card--resume reveal"
           href="https://supercoolresumegoliath.vercel.app/"
           target="_blank" rel="noopener noreferrer">
          <div className="scaylor__card-eyebrow mono-label">01 · The résumé</div>
          <h3 className="scaylor__card-title">
            The résumé that got me hired as an <em>SDR at Scaylor.</em>
          </h3>
          <div className="scaylor__card-meta">
            <span className="scaylor__url">supercoolresumegoliath.vercel.app</span>
            <span className="scaylor__arrow" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7"/>
                <path d="M8 7h9v9"/>
              </svg>
            </span>
          </div>
        </a>

        <article className="scaylor__card scaylor__card--automata reveal">
          <div className="scaylor__card-eyebrow mono-label">02 · How I hacked the system</div>
          <h3 className="scaylor__card-title">
            I built <em>Automata</em> — a dashboard for SDR data.
          </h3>
          <p className="scaylor__card-body">
            All the tools in one place. Contacts organized in a way that actually
            makes sense to you — by role, by company — with automatic cadence-loop
            creation and Attio integration for sequencing and automation.
          </p>
          <ul className="scaylor__chips">
            <li>Unified SDR dashboard</li>
            <li>Role / company organization</li>
            <li>Automatic cadence loops</li>
            <li>Attio CRM integration</li>
          </ul>
        </article>
      </div>
    </section>
  );
}

/* ---------- Education ---------- */
function Education() {
  return (
    <section className="education">
      <div className="education__inner reveal">
        <div className="eyebrow">Education</div>
        <div className="education__grid">
          <div className="education__main">
            <h2 className="h2">Bellevue College</h2>
            <p className="education__line">Associate Degree · December 2025</p>
            <p className="education__line education__line--accent">
              Transferring to University of Washington — Fall 2026
            </p>
            <p className="education__focus">Intended focus: Informatics &amp; Business Administration</p>
          </div>
          <div className="education__course">
            <div className="mono-label">Relevant coursework</div>
            <ul>
              <li>Intro to SQL</li>
              <li>HTML &amp; CSS</li>
              <li>Java</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section className="about" id="about">
      <div className="about__inner reveal">
        <div className="eyebrow">About</div>
        <p className="about__lead">
          Non-technical by background. Builder by obsession.
        </p>
        <div className="about__body">
          <p>My current workflow is basically:</p>
          <ul className="about__workflow">
            <li>have an idea</li>
            <li>open 37 tabs</li>
            <li>ask ChatGPT how to connect 4 services that should not work together</li>
            <li>larp with Claude Code for 1 hour &amp; wait 5 hours for it to reset</li>
            <li>accidentally ship a real product</li>
          </ul>
        </div>
        <div className="about__body">
          <p>Basically, I&rsquo;m larping into tech.</p>
          <p>I care about making things easy, simple, and smooth as hell to use — products that work like a legend and actually look good doing it.</p>
          <p>I still have lots and lots to learn, but I learn fast. Most of what&rsquo;s on this site was built in ~3 months (2 if you don&rsquo;t count the month I was out of da country).</p>
          <p>Still figuring it out in public. Still shipping anyway.</p>
          <p>And honestly? I can probably do the same with you too.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Magnetic CTA footer ----------
   The magnetism + cursor are driven globally by <GlobalCursor>; this just
   renders the button with a stable .hireme hook. */
function CTAFooter() {
  return (
    <footer className="cta" id="contact">
      <div className="cta__haze" />
      <div className="cta__inner reveal">
        <h2 className="cta__title">Let's build something <span className="text-iridescent">beautiful.</span></h2>
        <div className="cta__btnwrap">
          <a href="mailto:lakshitab93@outlook.com?subject=ur%20so%20awesome%20lets%20go&body=ur%20hired!" className="hireme">HIRE ME</a>
        </div>
        <div className="cta__foot">
          <span className="sky-nav__mark">Sky<span className="dot">.</span></span>
          <span className="caption">AI-native product builder · 2026</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { HackathonBanner, ProductExploration, Education, About, CTAFooter, SideRail });

/* ---------- Side rail: permanent contact links ---------- */
function SideRail() {
  return (
    <aside className="side-rail" aria-label="Contact links">
      <a className="side-rail__btn" href="https://github.com/skylynxf1"
         target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.47c.53.1.72-.23.72-.5v-1.74c-2.92.63-3.54-1.4-3.54-1.4-.48-1.22-1.17-1.55-1.17-1.55-.95-.65.07-.64.07-.64 1.06.07 1.61 1.09 1.61 1.09.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.18 0-1.14.41-2.08 1.08-2.81-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.07a10.04 10.04 0 0 1 5.26 0c2-1.35 2.88-1.07 2.88-1.07.58 1.45.22 2.52.11 2.79.67.73 1.08 1.67 1.08 2.81 0 4.02-2.46 4.91-4.8 5.17.38.33.71.97.71 1.95v2.89c0 .28.19.61.73.5A10.5 10.5 0 0 0 12 1.5"/>
        </svg>
      </a>
      <a className="side-rail__btn" href="https://www.linkedin.com/in/lakshitabisht/"
         target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.4v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
        </svg>
      </a>
      <a className="side-rail__btn" href="mailto:lakshitab93@outlook.com"
         aria-label="Email">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2"/>
          <path d="M3 7l9 6 9-6"/>
        </svg>
      </a>
    </aside>
  );
}
