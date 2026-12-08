'use client';

import { useEffect, useRef } from 'react';

const MORPH_MS = 1100;
const HOLD_MS = 2600;
// Past this blur the fading word is nearly invisible anyway, and bigger radii cost far more to draw.
const MAX_BLUR = 28;

// Gooey morph between words: the old word blurs out while the new one blurs in, and an SVG
// alpha threshold turns the overlap into one shape that melts from one word into the next.
// Server render and reduced motion show the first word only, so the headline reads normally.
// To keep phones smooth, frames only run during the ~1s morph itself; while a word rests we just
// wait, and everything stops while the hero is scrolled away or the tab is in the background.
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
    let raf = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let onScreen = true;
    let morphStart = 0;

    const blur = (x: number) => `blur(${Math.min(8 / x - 8, MAX_BLUR).toFixed(1)}px)`;
    const setPair = (from: string, to: string) => {
      a.textContent = from;
      b.textContent = to;
    };
    const paint = (f: number) => {
      // f goes 0 → 1 across the morph.
      const inv = 1 - f;
      b.style.filter = f > 0 ? blur(f) : `blur(${MAX_BLUR}px)`;
      b.style.opacity = `${Math.pow(f, 0.4)}`;
      a.style.filter = inv > 0 ? blur(inv) : `blur(${MAX_BLUR}px)`;
      a.style.opacity = `${Math.pow(inv, 0.4)}`;
    };
    const rest = () => {
      a.style.filter = '';
      a.style.opacity = '1';
      b.style.filter = '';
      b.style.opacity = '0';
      inner.style.filter = '';
    };
    const running = () => onScreen && !document.hidden;

    const frame = (now: number) => {
      const f = Math.min((now - morphStart) / MORPH_MS, 1);
      paint(f);
      if (f < 1) {
        raf = requestAnimationFrame(frame);
        return;
      }
      raf = 0;
      index = (index + 1) % words.length;
      setPair(words[index], words[(index + 1) % words.length]);
      rest();
      schedule();
    };
    const startMorph = () => {
      timer = undefined;
      if (!running()) return; // resumes from onChange when the hero is back in view
      // The threshold filter only runs during the morph, so the resting word keeps smooth edges.
      inner.style.filter = 'url(#vera-morph-threshold)';
      morphStart = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const schedule = () => {
      clearTimeout(timer);
      timer = running() ? setTimeout(startMorph, HOLD_MS) : undefined;
    };
    const onChange = () => {
      if (!running()) {
        // Pause: finish cleanly on the current word.
        clearTimeout(timer);
        timer = undefined;
        if (raf) { cancelAnimationFrame(raf); raf = 0; rest(); }
      } else if (!raf && !timer) {
        schedule();
      }
    };

    setPair(words[0], words[1]);
    rest();
    schedule();

    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onChange(); });
    io.observe(wrap);
    document.addEventListener('visibilitychange', onChange);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onChange);
      rest();
      setPair(words[0], '');
    };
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
