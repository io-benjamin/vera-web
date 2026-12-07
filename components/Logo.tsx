import type { CSSProperties } from 'react';

/**
 * Vera logo: a search key whose screen shows a ranked list (the "Top Spot" bars).
 * The green bar is #1; in the intro it climbs from #3 to #1, then the list tapers into a V. Change VARIANT to swap the key style everywhere.
 */
export type KeyVariant = 'keycap' | 'tile' | 'front';
export const VARIANT: KeyVariant = 'keycap';

// Top Spot bars in a 100x100 box: [x, y, width], height 20, fully rounded. Index 0 is the green #1 bar.
const FINAL: [number, number, number][] = [
  [10, 14, 80],
  [24, 40, 52],
  [39, 66, 22],
];
// Intro motion, as a ranking: list widths per bar, then the slot order top to bottom at each step.
// The green bar starts third, overtakes one position at a time, then the list tapers into the V.
const LIST_W = [52, 52, 52]; // identical bars while ranking; they only taper at the end
const SLOT_Y = [14, 40, 66];
const ORDERS = { t0: [1, 2, 0], t1: [1, 0, 2], t2: [0, 1, 2] } as const;
const PASS = 16; // how far the green bar slides out while overtaking

type Box = [number, number, number];
function listBox(order: readonly number[], i: number): Box {
  return [24, SLOT_Y[order.indexOf(i)], LIST_W[i]];
}
function midBox(a: Box, b: Box, push: number): Box {
  return [(a[0] + b[0]) / 2 + push, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
}
function stages(i: number): Record<string, Box> {
  const t0 = listBox(ORDERS.t0, i);
  const t1 = listBox(ORDERS.t1, i);
  const t2 = listBox(ORDERS.t2, i);
  return {
    t0,
    t1m: midBox(t0, t1, i === 0 ? PASS : i === 2 ? -3 : 0),
    t1,
    t2m: midBox(t1, t2, i === 0 ? PASS : i === 1 ? -3 : 0),
    t2,
  };
}

const KEY = {
  keycap: { cx: 55, cy: 44.5, s: 0.44 },
  tile: { cx: 50, cy: 50, s: 0.5 },
  front: { cx: 50, cy: 45, s: 0.46 },
} as const;

type Colors = { ink: string; accent: string; face: string };
const LIGHT: Colors = { ink: 'var(--ink)', accent: 'var(--forest)', face: 'var(--paper)' };
const DARK: Colors = { ink: 'var(--cream)', accent: 'var(--mint)', face: 'var(--ink)' };

function Bars({ cx, cy, s, ink, accent, animate }: { cx: number; cy: number; s: number; ink: string; accent: string; animate?: boolean }) {
  const ox = cx - 50 * s;
  const oy = cy - 50 * s;
  // Each bar is two round caps plus a straight middle, so it can change length without
  // squashing its rounded ends. Green is drawn last so it passes in front of the others.
  const order = [2, 1, 0];
  const r = 10 * s;
  const move = (bx: number, by: number, x: number, y: number) =>
    `translate(${((bx - x) * s).toFixed(2)}px, ${((by - y) * s).toFixed(2)}px)`;
  return (
    <>
      {order.map((i) => {
        const [x, y, w] = FINAL[i];
        const fill = i === 0 ? accent : ink;
        const left: Record<string, string> = {};
        const right: Record<string, string> = {};
        const mid: Record<string, string> = {};
        if (animate) {
          for (const [name, [bx, by, bw]] of Object.entries(stages(i))) {
            left[`--${name}`] = move(bx, by, x, y);
            right[`--${name}`] = move(bx + bw, by, x + w, y);
            mid[`--${name}`] = `${move(bx, by, x, y)} scaleX(${((bw - 20) / (w - 20)).toFixed(3)})`;
          }
        }
        const cls = animate ? 'vera-bar-climb' : undefined;
        const cy = oy + (y + 10) * s;
        const midX = ox + (x + 10) * s;
        return (
          <g key={i} fill={fill}>
            <rect
              className={cls}
              x={midX}
              y={oy + y * s}
              width={(w - 20) * s}
              height={20 * s}
              style={{ transformOrigin: `${midX}px 0px`, ...mid } as CSSProperties}
            />
            <circle className={cls} cx={midX} cy={cy} r={r} style={left as CSSProperties} />
            <circle className={cls} cx={ox + (x + w - 10) * s} cy={cy} r={r} style={right as CSSProperties} />
          </g>
        );
      })}
    </>
  );
}

function KeyShape({ variant, ink, face }: { variant: KeyVariant; ink: string; face: string }) {
  if (variant === 'keycap') {
    // A solid key tilted a few degrees, with its depth showing on the left and bottom.
    const steps = Array.from({ length: 9 }, (_, k) => k / 8);
    return (
      <>
        {steps.map((t) => (
          <rect key={t} x={8 + 10 * t} y={22 - 12 * t} width="74" height="72" rx="19" fill={ink} />
        ))}
        <rect x="24.5" y="15.5" width="61" height="58" rx="13" fill={face} />
      </>
    );
  }
  if (variant === 'tile') {
    return (
      <>
        <rect x="8" y="8" width="84" height="84" rx="26" fill={ink} />
        <rect x="17" y="17" width="66" height="66" rx="18" fill={face} />
      </>
    );
  }
  return (
    <>
      <rect x="8" y="10" width="84" height="82" rx="24" fill={ink} />
      <rect x="16" y="17" width="68" height="56" rx="16" fill={face} />
    </>
  );
}

export function LogoMark({
  size = 40,
  tone = 'light',
  animate = false,
  variant = VARIANT,
  title,
}: {
  size?: number;
  tone?: 'light' | 'dark';
  animate?: boolean;
  variant?: KeyVariant;
  title?: string;
}) {
  const c = tone === 'dark' ? DARK : LIGHT;
  const k = KEY[variant];
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      style={{ overflow: 'visible', flex: 'none' }}
    >
      <g style={variant === 'keycap' ? { transform: 'rotate(-5deg)', transformOrigin: '50px 50px' } : undefined}>
        <KeyShape variant={variant} ink={c.ink} face={c.face} />
        <Bars cx={k.cx} cy={k.cy} s={k.s} ink={c.ink} accent={c.accent} animate={animate} />
      </g>
    </svg>
  );
}

/** Mark plus the lowercase "vera" wordmark. */
export default function Logo({
  size = 40,
  tone = 'light',
  animate = false,
  className = '',
}: {
  size?: number;
  tone?: 'light' | 'dark';
  animate?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center ${className}`} style={{ gap: size * 0.24 }}>
      <LogoMark size={size} tone={tone} animate={animate} />
      <span
        className={`font-logo ${animate ? 'vera-word-in' : ''}`}
        style={{
          fontSize: size * 1.02,
          fontWeight: 600,
          lineHeight: 1,
          letterSpacing: '-0.045em',
          color: tone === 'dark' ? 'var(--cream)' : 'var(--ink)',
          paddingBottom: size * 0.1,
        }}
      >
        vera
      </span>
    </span>
  );
}

/** Page loader: the three Top Spot bars bounce in a wave. */
export function Loader({ label = 'Loading' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-4">
      <svg viewBox="0 0 100 100" width="72" height="72" aria-hidden="true" style={{ overflow: 'visible' }}>
        {FINAL.map(([x, y, w], i) => (
          <rect
            key={i}
            className="vera-bounce"
            x={x}
            y={y}
            width={w}
            height={20}
            rx={10}
            fill={i === 0 ? 'var(--forest)' : 'var(--ink)'}
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </svg>
      <span className="sr-only">{label}</span>
    </div>
  );
}
