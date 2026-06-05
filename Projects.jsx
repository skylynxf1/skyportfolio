/* ============================================================
   Sky Portfolio — Project Showcase
   Cinematic case-study cards that activate on scroll.
   ============================================================ */
const PROJECTS = [
  {
    id: 'halo', num: '01', title: 'Halo',
    tagline: 'AI-native computer interaction',
    desc: 'A voice-first interaction system that orchestrates workflows, scans the environment, and controls the desktop — multimodal reasoning that understands the world around it.',
    features: ['Real-time voice interaction', 'Environment awareness & sign reading', 'Autonomous workflows', 'Conversational AI control'],
    stack: ['AWS', 'YOLO', 'OCR', 'ASR', 'TTS', 'Box', 'Apify', 'React'],
    mood: 'mood-halo',
    video: './assets/halo-demo.mp4',
    github: 'https://github.com/gaganshivakumara/Autnio',
  },
  {
    id: 'memodi', num: '02', title: 'Memodi',
    tagline: 'An AI memory companion',
    desc: 'A warm, emotionally intelligent assistant built for dementia support and caregiving — memory retrieval, a caregiver dashboard, and gentle distress detection.',
    features: ['Emotional AI assistant', 'Memory retrieval & cognitive timeline', 'Caregiver dashboard', 'Object finding & distress detection'],
    stack: ['AWS Lambda', 'OCR', 'Speech systems', 'Object tracking', 'Serverless'],
    mood: 'mood-memodi',
    video: './assets/memodi-demo.mp4',
    github: 'https://github.com/jatishay07/Memodi',
  },
  {
    id: 'homebase', num: '03', title: 'Homebase',
    tagline: 'Spatial home visualization',
    desc: 'Turns floor plans and photos into browsable 3D walkthroughs with AI room interpretation — explore a home through a conversational spatial interface.',
    features: ['Browser walkthroughs', 'Floor plan parsing', 'AI room interpretation', 'Conversational interface'],
    stack: ['Next.js', 'Three.js', 'FastAPI', 'Photon', 'RocketRide'],
    mood: 'mood-homebase',
    video: './assets/homebase-demo.mp4',
    github: 'https://github.com/skylynxf1/homebase',
  },
  {
    id: 'pindev', num: '04', title: 'Pindev',
    tagline: 'Prototype faster in the AI era',
    desc: 'A platform helping builders and developers move from idea to product faster — collaborative workflows and a startup-oriented builder ecosystem.',
    features: ['Collaborative workflows', 'Product exploration', 'Builder ecosystem', 'Startup-oriented UX'],
    stack: ['Builder tooling', 'Collaboration', 'AI workflows'],
    mood: 'mood-pindev',
    video: './assets/pindev-demo.mp4',
    github: 'https://github.com/skylynxf1/pindev',
    hasAudio: true,
  },
];

function DemoFrame({ mood, label, video, youtube, active, hasAudio }) {
  const vidRef = useRef(null);
  const wrapRef = useRef(null);
  // Start muted so autoplay always works in every browser. The volume toggle
  // (rendered for videos with audio) lets the user unmute on click \u2014 that
  // gesture counts as the required user interaction for sound.
  const [muted, setMuted] = useState(true);
  // auto-crop letterbox bars baked into the video (first decoded frame)
  useEffect(() => {
    if (!video || !vidRef.current) return;
    const v = vidRef.current;
    const applyCrop = () => {
      const W = v.videoWidth, H = v.videoHeight;
      if (!W || !H || !wrapRef.current) return;
      let cropL = 0, cropT = 0, cropW = W, cropH = H;
      try {
        const scale = 240 / Math.max(W, H);
        const cw = Math.max(1, Math.round(W * scale));
        const ch = Math.max(1, Math.round(H * scale));
        const canvas = document.createElement('canvas');
        canvas.width = cw; canvas.height = ch;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(v, 0, 0, cw, ch);
        const data = ctx.getImageData(0, 0, cw, ch).data;
        const TH = 18;
        const lit = (x, y) => {
          const i = (y * cw + x) * 4;
          return data[i] > TH || data[i + 1] > TH || data[i + 2] > TH;
        };
        let top = 0, bottom = ch - 1, left = 0, right = cw - 1;
        scanTop: for (let y = 0; y < ch; y++) { for (let x = 0; x < cw; x++) if (lit(x, y)) { top = y; break scanTop; } }
        scanBot: for (let y = ch - 1; y >= 0; y--) { for (let x = 0; x < cw; x++) if (lit(x, y)) { bottom = y; break scanBot; } }
        scanL: for (let x = 0; x < cw; x++) { for (let y = 0; y < ch; y++) if (lit(x, y)) { left = x; break scanL; } }
        scanR: for (let x = cw - 1; x >= 0; x--) { for (let y = 0; y < ch; y++) if (lit(x, y)) { right = x; break scanR; } }
        const cwc = right - left + 1, chc = bottom - top + 1;
        if (cwc > cw * 0.4 && chc > ch * 0.4) {
          cropL = (left / cw) * W;
          cropT = (top / ch) * H;
          cropW = (cwc / cw) * W;
          cropH = (chc / ch) * H;
        }
      } catch (_) { /* CORS or other failure → use full frame */ }
      const wrap = wrapRef.current;
      wrap.style.aspectRatio = `${cropW} / ${cropH}`;
      v.style.inset = 'auto';
      v.style.position = 'absolute';
      v.style.width = `${(W / cropW) * 100}%`;
      v.style.height = `${(H / cropH) * 100}%`;
      v.style.left = `${(-cropL / cropW) * 100}%`;
      v.style.top = `${(-cropT / cropH) * 100}%`;
      v.style.objectFit = 'fill';
    };
    const onReady = () => applyCrop();
    if (v.readyState >= 2) onReady();
    else v.addEventListener('loadeddata', onReady, { once: true });
    return () => v.removeEventListener('loadeddata', onReady);
  }, [video]);

  // play only when the project card is active; pause + rewind otherwise
  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    if (active) {
      v.play().catch(() => {
        // unmuted autoplay was blocked — fall back to muted so playback continues
        if (hasAudio && !v.muted) { v.muted = true; setMuted(true); v.play().catch(() => {}); }
      });
    }
    else { v.pause(); }
  }, [active, video, hasAudio]);

  // keep the <video> muted state in sync with React state
  useEffect(() => {
    const v = vidRef.current;
    if (!v) return;
    v.muted = muted;
    if (!muted && active) v.play().catch(() => {});
  }, [muted, active]);

  const ytSrc = youtube
    ? `https://www.youtube.com/embed/${youtube}?autoplay=${active ? 1 : 0}&mute=1&loop=1&playlist=${youtube}&controls=0&modestbranding=1&rel=0&playsinline=1&showinfo=0`
    : null;
  const hasMedia = !!(video || youtube);

  return (
    <div ref={wrapRef}
         className={'demoframe ' + mood + (hasMedia ? ' demoframe--video' : '') + (youtube ? ' demoframe--youtube' : '')}>
      {video && (
        <video ref={vidRef} className="demoframe__video"
               src={video} autoPlay muted={muted} loop playsInline preload="auto" />
      )}
      {video && (
        <div className="demoframe__controls">
          <button type="button"
            className="demoframe__ctrl demoframe__restart"
            onClick={(e) => {
              e.stopPropagation();
              const v = vidRef.current; if (!v) return;
              try { v.currentTime = 0; } catch (_) {}
              v.play().catch(() => {});
            }}
            aria-label="Restart video">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7"/>
              <polyline points="3 4 3 10 9 10"/>
            </svg>
          </button>
          {hasAudio && (
            <button type="button"
              className={'demoframe__ctrl demoframe__volume' + (muted ? ' is-muted' : '')}
              onClick={(e) => { e.stopPropagation(); setMuted((m) => !m); }}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              aria-pressed={!muted}>
              {muted ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5L6 9H2v6h4l5 4z"/>
                  <line x1="22" y1="9" x2="16" y2="15"/>
                  <line x1="16" y1="9" x2="22" y2="15"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5L6 9H2v6h4l5 4z"/>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
                </svg>
              )}
            </button>
          )}
        </div>
      )}
      {youtube && (
        <iframe className="demoframe__yt"
                src={ytSrc} title={label}
                frameBorder="0" allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen />
      )}
      {!hasMedia && (
        <div className="demoframe__inner">
          <div className="demoframe__orb" />
          <div className="demoframe__scan" />
        </div>
      )}
      <span className="demoframe__label mono-label">{label} · live demo</span>
      <span className="demoframe__dot" />
      <div className="demoframe__reflection" />
    </div>
  );
}

function ProjectCard({ p, index }) {
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const root = el.closest('.sky-scroll') || document.scrollingElement;
    const check = () => {
      const r = el.getBoundingClientRect();
      const vh = (root.clientHeight) || window.innerHeight;
      const center = r.top + r.height / 2;
      setActive(center > vh * 0.12 && center < vh * 0.88);
    };
    check();
    const target = root === document.scrollingElement ? window : root;
    target.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => { target.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, []);
  const flip = index % 2 === 1;
  return (
    <article ref={ref} id={p.id}
      className={'project' + (active ? ' is-active' : '') + (flip ? ' project--flip' : '')}>
      <div className="project__glow" />
      <div className="project__body">
        <div className="project__info">
          <div className="eyebrow">{p.num} — {p.title}</div>
          <h3 className="project__title">{p.tagline}</h3>
          <p className="project__desc">{p.desc}</p>
          <ul className="project__features">
            {p.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          <div className="project__stack">
            <span className="project__stack-lbl">Built with</span>
            <span className="project__stack-val">
              {p.stack.map((s, i) => (
                <React.Fragment key={s}>
                  {i > 0 && <span className="sep">/</span>}{s}
                </React.Fragment>
              ))}
            </span>
          </div>
          {p.github && (
            <div className="project__actions">
              <a className="gh-pill" href={p.github} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 1.5a10.5 10.5 0 0 0-3.32 20.47c.53.1.72-.23.72-.5v-1.74c-2.92.63-3.54-1.4-3.54-1.4-.48-1.22-1.17-1.55-1.17-1.55-.95-.65.07-.64.07-.64 1.06.07 1.61 1.09 1.61 1.09.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.27-4.78-1.17-4.78-5.18 0-1.14.41-2.08 1.08-2.81-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.07a10.04 10.04 0 0 1 5.26 0c2-1.35 2.88-1.07 2.88-1.07.58 1.45.22 2.52.11 2.79.67.73 1.08 1.67 1.08 2.81 0 4.02-2.46 4.91-4.8 5.17.38.33.71.97.71 1.95v2.89c0 .28.19.61.73.5A10.5 10.5 0 0 0 12 1.5"/>
                </svg>
                <span>GitHub</span>
              </a>
            </div>
          )}
        </div>
        <div className="project__media">
          <DemoFrame mood={p.mood} label={p.title} video={p.video} youtube={p.youtube} active={active} hasAudio={p.hasAudio} />
        </div>
      </div>
    </article>
  );
}

function ProjectShowcase() {
  return (
    <section className="showcase" id="work">
      <div className="showcase__head reveal">
        <div className="eyebrow">Selected Work</div>
        <h2 className="h2">Four systems, built in clouds.</h2>
      </div>
      <div className="showcase__list">
        {PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
      </div>
    </section>
  );
}

Object.assign(window, { ProjectShowcase, ProjectCard, DemoFrame, PROJECTS });
