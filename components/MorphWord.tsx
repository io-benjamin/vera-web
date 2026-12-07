'use client';

import { useEffect, useRef } from 'react';

const MORPH_MS = 1100;
const HOLD_MS = 2600;

// Gooey morph between words: the old word blurs out while the new one blurs in, and an SVG
// alpha threshold turns the overlap into one shape that melts from one word into the next.
// Server render and reduced motion show the first word only, so the headline reads normally.
export default function MorphWord({ words, className = '' }: { words: string[]; className?: string }) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const aRef = useRef<HTMLSpanElement>(null);
  const bRef = useRef<HTMLSpanElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current, a = aRef.current, b = bRef.current, inner = innerRef.current;
    if (!wrap || !a || !b || !inner || words.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let index = 0;
    let phaseStart = performance.now();
    let morphing = false;
    let raf = 0;
    let visible = true;

    const setPair = (from: string, to: string) => {
      a.textContent = from;
      b.textContent = to;
    };
    const paint = (f: number) => {
      // f goes 0 → 1 across the morph.
      const inv = 1 - f;
      b.style.filter = f > 0 ? `blur(${Math.min(8 / f - 8, 100)}px)` : 'blur(100px)';
      b.style.opacity = `${Math.pow(f, 0.4)}`;
      a.style.filter = inv > 0 ? `blur(${Math.min(8 / inv - 8, 100)}px)` : 'blur(100px)';
      a.style.opacity = `${Math.pow(inv, 0.4)}`;
    };
    const rest = () => {
      a.style.filter = '';
      a.style.opacity = '1';
      b.style.filter = '';
      b.style.opacity = '0';
    };

    setPair(words[0], words[1]);
    rest();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) { phaseStart = now; return; }
      const t = now - phaseStart;
      if (!morphing) {
        // The threshold filter only runs during the morph, so the resting word keeps smooth edges.
        if (t >= HOLD_MS) { morphing = true; phaseStart = now; inner.style.filter = 'url(#vera-morph-threshold)'; }
        return;
      }
      const f = Math.min(t / MORPH_MS, 1);
      paint(f);
      if (f >= 1) {
        index = (index + 1) % words.length;
        setPair(words[index], words[(index + 1) % words.length]);
        rest();
        inner.style.filter = '';
        morphing = false;
        phaseStart = now;
      }
    };
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(wrap);
    return () => { cancelAnimationFrame(raf); io.disconnect(); rest(); setPair(words[0], ''); };
  }, [words]);

  return (
    <span ref={wrapRef} className={`morph-word ${className}`}>
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <filter id="vera-morph-threshold">
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140" />
          </filter>
        </defs>
      </svg>
      <span ref={innerRef} className="morph-word-inner">
        <span ref={aRef}>{words[0]}</span>
        <span ref={bRef} aria-hidden="true" style={{ opacity: 0 }} />
      </span>
    </span>
  );
}
