'use client';

import { useEffect, useRef, useState } from 'react';

// A counter that ticks while the element is on screen. With reduced motion it holds at `restAt`.
export function useTicker(intervalMs: number, restAt: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(restAt);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduced(isReduced);
    if (isReduced || !ref.current) return;
    setTick(0);
    let timer: ReturnType<typeof setInterval> | null = null;
    const start = () => { if (!timer) timer = setInterval(() => setTick((t) => t + 1), intervalMs); };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    const el = ref.current;
    // data-offscreen also pauses the section's CSS loops (pin pulse, caret) while it's out of view.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.removeAttribute('data-offscreen'); start(); }
      else { el.setAttribute('data-offscreen', ''); stop(); }
    });
    io.observe(ref.current);
    return () => { stop(); io.disconnect(); };
  }, [intervalMs]);

  return { ref, tick, reduced };
}
