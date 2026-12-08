'use client';

import { useEffect, useRef } from 'react';

const FADE_MS = 900;
const HOLD_MS = 2800;

// Rotating headline word: the old word fades and drifts up while the new one settles in.
// Only opacity and transform change, so the browser can run it on the GPU without
// repainting the headline (the old blur + SVG filter version stalled phones and Safari).
// Server render and reduced motion show the first word only, so the headline reads normally.
export default function MorphWord({ words, className = '' }: { words: string[]; className?: string }) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const aRef = useRef<HTMLSpanElement>(null);
  const bRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current, a = aRef.current, b = bRef.current;
    if (!wrap || !a || !b || words.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let index = 0;
    let front = a; // the word currently showing
    let back = b;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let visible = true;

    const show = (el: HTMLSpanElement) => { el.style.opacity = '1'; el.style.transform = 'none'; };
    const hideBelow = (el: HTMLSpanElement) => { el.style.opacity = '0'; el.style.transform = 'translateY(0.18em)'; };
    const hideAbove = (el: HTMLSpanElement) => { el.style.opacity = '0'; el.style.transform = 'translateY(-0.18em)'; };

    const step = () => {
      if (!visible || document.hidden) { timer = setTimeout(step, HOLD_MS); return; }
      index = (index + 1) % words.length;
      // Park the incoming word below without animating, then cross-fade both.
      back.style.transition = 'none';
      back.textContent = words[index];
      hideBelow(back);
      void back.offsetWidth;
      back.style.transition = '';
      show(back);
      hideAbove(front);
      back.removeAttribute('aria-hidden');
      front.setAttribute('aria-hidden', 'true');
      [front, back] = [back, front];
      timer = setTimeout(step, HOLD_MS + FADE_MS);
    };
    timer = setTimeout(step, HOLD_MS);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.1 });
    io.observe(wrap);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      a.textContent = words[0];
      a.removeAttribute('aria-hidden');
      show(a);
      b.textContent = '';
      b.setAttribute('aria-hidden', 'true');
      hideBelow(b);
    };
  }, [words]);

  return (
    <span ref={wrapRef} className={`morph-word ${className}`}>
      <span className="morph-word-inner">
        <span ref={aRef}>{words[0]}</span>
        <span ref={bRef} aria-hidden="true" style={{ opacity: 0 }} />
      </span>
    </span>
  );
}
