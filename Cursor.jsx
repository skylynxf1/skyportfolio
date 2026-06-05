/* ============================================================
   Sky Portfolio — Global magnetic cursor
   A soft dot replaces the native cursor across the experience,
   and is magnetically pulled toward the "HIRE ME" button
   (which then breaks free and chases it once reached).
   ============================================================ */
function GlobalCursor({ enabled, magnetism }) {
  const dotRef = React.useRef(null);
  const s = React.useRef({ mx: 0, my: 0, cx: 0, cy: 0, bx: 0, by: 0 });

  React.useEffect(() => {
    const root = document.querySelector('.sky-scroll');
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!enabled || !fine) {
      root && root.classList.remove('cursor-hidden');
      return;
    }
    root && root.classList.add('cursor-hidden');
    s.current.mx = window.innerWidth / 2;
    s.current.my = window.innerHeight / 2;
    s.current.cx = s.current.mx; s.current.cy = s.current.my;

    const onMove = (e) => { s.current.mx = e.clientX; s.current.my = e.clientY; };
    const onOver = (e) => {
      const dot = dotRef.current; if (!dot) return;
      const interactive = e.target.closest('a, button, [role="button"], input, .hireme');
      dot.classList.toggle('is-hover', !!interactive && !e.target.closest('.hireme'));
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);

    let raf;
    const tick = () => {
      const dot = dotRef.current;
      const btn = document.querySelector('.hireme');
      const cta = document.querySelector('.cta');
      let tx = s.current.mx, ty = s.current.my, pull = 0, chasing = false;
      if (btn) {
        const r = btn.getBoundingClientRect();
        const ctrX = r.left + r.width / 2, ctrY = r.top + r.height / 2;
        const homeX = ctrX - s.current.bx, homeY = ctrY - s.current.by;
        const dx = ctrX - s.current.mx, dy = ctrY - s.current.my, dist = Math.hypot(dx, dy);
        // when the cursor enters the CTA section, the button latches on and
        // chases the cursor for the entire section — no proximity threshold.
        let inSection = false;
        if (cta) {
          const c = cta.getBoundingClientRect();
          inSection = s.current.mx >= c.left && s.current.mx <= c.right
                   && s.current.my >= c.top  && s.current.my <= c.bottom;
        }
        const R = 220 * magnetism, REACH = 86;
        let txB, tyB;
        if (inSection || dist < REACH) {
          chasing = true; txB = s.current.mx - homeX; tyB = s.current.my - homeY;
        }
        else if (dist < R) {
          pull = 1 - dist / R; txB = -dx * pull * 0.22; tyB = -dy * pull * 0.22;
          tx = s.current.mx + dx * pull * 0.55; ty = s.current.my + dy * pull * 0.55;
        } else { txB = 0; tyB = 0; }
        const k = chasing ? 0.16 : 0.12;
        s.current.bx += (txB - s.current.bx) * k; s.current.by += (tyB - s.current.by) * k;
        btn.style.transform = `translate(${s.current.bx}px, ${s.current.by}px)`;
        btn.classList.toggle('is-near', pull > 0.12 || chasing);
        if (chasing) { tx = s.current.mx; ty = s.current.my; }
      }
      s.current.cx += (tx - s.current.cx) * 0.25;
      s.current.cy += (ty - s.current.cy) * 0.25;
      if (dot) {
        dot.style.transform = `translate(${s.current.cx}px, ${s.current.cy}px) translate(-50%, -50%)`;
        dot.classList.toggle('is-pulling', pull > 0.05 && !chasing);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      cancelAnimationFrame(raf);
      root && root.classList.remove('cursor-hidden');
    };
  }, [enabled, magnetism]);

  if (!enabled) return null;
  return <div className="magnetic-cursor magnetic-cursor--global" ref={dotRef} aria-hidden="true" />;
}

Object.assign(window, { GlobalCursor });
