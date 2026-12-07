'use client';

import { useTicker } from './useTicker';

const CHECKS = ['Found for the right searches', 'Details correct everywhere', 'Looks open and active', 'Reviews coming in', 'Every review answered', 'Protected from bad edits', 'Climbing the map'];

// Animated checklist: a Google Business Profile gets fixed item by item while the strength score fills.
export default function ProfileMeter() {
  const { ref, tick } = useTicker(120, 8 + CHECKS.length * 8);
  const t = tick % 90;
  const done = Math.min(CHECKS.length, Math.floor(Math.max(0, t - 8) / 8));
  const pct = 34 + Math.round(done * (64 / CHECKS.length));

  return (
    <div ref={ref} className="border-[1.5px] border-ink bg-paper">
      <div className="flex items-center justify-between border-b-[1.5px] border-ink px-5 py-3.5">
        <span className="font-mono text-[12px] uppercase tracking-[0.08em]">Google profile strength</span>
        <span className="font-display text-[40px] text-forest" aria-live="off">{pct}%</span>
      </div>
      <div className="h-2.5 bg-[var(--line-soft)]" aria-hidden="true">
        <div className="h-2.5 bg-forest" style={{ width: `${pct}%`, transition: 'width 500ms ease' }} />
      </div>
      <ul className="px-5 pb-4 pt-2">
        {CHECKS.map((label, i) => {
          const ok = i < done;
          return (
            <li key={label} className="flex items-center gap-3.5 border-b border-[var(--line-soft)] py-2.5 last:border-b-0">
              <span
                className="flex h-6 w-6 flex-none items-center justify-center border-[1.5px] border-ink text-[14px] font-bold text-white"
                style={{ background: ok ? 'var(--forest)' : 'var(--paper)', transition: 'background 300ms' }}
                aria-hidden="true"
              >
                {ok ? '✓' : ''}
              </span>
              <span className="flex-auto text-[16px] font-medium">{label}</span>
              <span className="font-mono text-[12px] text-muted">{ok ? 'fixed' : 'missing'}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
