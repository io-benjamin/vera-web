import type { ScorePoint } from '@/lib/portal/types';
import type { CategoryScore } from '@/lib/portal/score';
import { scoreBand } from '@/lib/portal/score';
import { formatDate } from './ui';

const TONE_CLS = { good: 'text-portal-good', warn: 'text-portal-warn', bad: 'text-portal-bad' } as const;

export function ScoreHero({ trend }: { trend: ScorePoint[] }) {
  const now = trend[trend.length - 1];
  const first = trend[0];
  const band = scoreBand(now.score);
  const change = now.score - first.score;
  return (
    <div>
      <div className="flex items-end gap-3">
        <span className="portal-display portal-num text-8xl leading-none">{now.score}</span>
        <span className="pb-1 text-lg text-portal-muted">/ 100</span>
      </div>
      <p className={`mt-2 text-sm font-medium ${TONE_CLS[band.tone]}`}>{band.label}</p>
      {trend.length > 1 && (
        <p className="mt-1 text-sm text-portal-muted">
          {change >= 0 ? 'Up' : 'Down'} {Math.abs(change)} points since {first.label.toLowerCase()} ({formatDate(first.date)})
        </p>
      )}
    </div>
  );
}

/** Score over time. One series, so no legend; hover a point for its value. */
export function ScoreTrend({ trend }: { trend: ScorePoint[] }) {
  const w = 320;
  const h = 120;
  const pad = { l: 28, r: 12, t: 10, b: 22 };
  const iw = w - pad.l - pad.r;
  const ih = h - pad.t - pad.b;
  const x = (i: number) => pad.l + (trend.length === 1 ? iw / 2 : (i / (trend.length - 1)) * iw);
  const y = (v: number) => pad.t + ih - (v / 100) * ih;
  const path = trend.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.score)}`).join(' ');

  return (
    <figure>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label={`Vera Score over time: ${trend.map((p) => `${p.label} ${p.score}`).join(', ')}`}>
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={w - pad.r} y1={y(v)} y2={y(v)} stroke="var(--portal-line)" strokeWidth={1} />
            <text x={pad.l - 6} y={y(v) + 3} textAnchor="end" fontSize={9} fill="var(--portal-muted)">
              {v}
            </text>
          </g>
        ))}
        <path d={path} fill="none" stroke="var(--portal-accent)" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {trend.map((p, i) => (
          <g key={p.date + i} className="group">
            <circle cx={x(i)} cy={y(p.score)} r={12} fill="transparent" />
            <circle cx={x(i)} cy={y(p.score)} r={4.5} fill="var(--portal-accent)" stroke="var(--portal-surface)" strokeWidth={2} />
            <text x={x(i)} y={y(p.score) - 9} textAnchor="middle" fontSize={10} fontWeight={600} fill="var(--portal-ink)" className="portal-num">
              {p.score}
            </text>
            <text x={x(i)} y={h - 6} textAnchor="middle" fontSize={9} fill="var(--portal-muted)">
              {formatDate(p.date)}
            </text>
            <title>{`${p.label}, ${formatDate(p.date, { month: 'long', day: 'numeric', year: 'numeric' })}: ${p.score}`}</title>
          </g>
        ))}
      </svg>
    </figure>
  );
}

/** Each category's share of its possible points. */
export function CategoryBars({ categories }: { categories: CategoryScore[] }) {
  return (
    <ul className="space-y-3">
      {categories.map((c) => (
        <li key={c.category} title={`${c.label}: ${c.earned.toFixed(1)} of ${c.possible.toFixed(1)} score points`}>
          <div className="mb-1 flex justify-between text-sm">
            <span>{c.label}</span>
            <span className="portal-num text-portal-muted">
              {c.earned.toFixed(0)} / {c.possible.toFixed(0)} pts
            </span>
          </div>
          <div className="h-2 rounded-full bg-portal-sunken" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={c.score} aria-label={`${c.label} ${c.score}%`}>
            <div className="h-2 rounded-full bg-portal-accent" style={{ width: `${Math.max(c.score, 2)}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
