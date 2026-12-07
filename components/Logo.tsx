import type { CSSProperties } from 'react';

/**
 * Vera logo: a search key whose screen shows a ranked list (the "Top Spot" bars).
 * The green bar is #1. Change VARIANT to swap the key style everywhere.
 */
export type KeyVariant = 'keycap' | 'tile' | 'front';
export const VARIANT: KeyVariant = 'keycap';

// Top Spot bars in a 100x100 box: [x, y, width], height 20, fully rounded. Index 0 is the green #1 bar.
const FINAL: [number, number, number][] = [
  [10, 14, 80],
  [24, 40, 52],
  [39, 66, 22],
];
// Where each bar starts in the intro: a plain left-aligned list with the green one last...
const LIST: [number, number, number][] = [
  [10, 66, 44],
  [10, 14, 60],
  [10, 40, 52],
];
// ...then the green one climbs to the top before the list tapers into a V.
const CLIMB: [number, number, number][] = [
  [10, 14, 44],
  [10, 40, 60],
  [10, 66, 52],
];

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
  return (
    <>
      {FINAL.map(([x, y, w], i) => {
        const vars = (from: [number, number, number], n: 1 | 2) => ({
          [`--dx${n}`]: `${((from[0] - x) * s).toFixed(2)}px`,
          [`--dy${n}`]: `${((from[1] - y) * s).toFixed(2)}px`,
          [`--sx${n}`]: (from[2] / w).toFixed(3),
        });
        const style = {
          transformOrigin: `${ox + x * s}px ${oy + y * s}px`,
          ...(animate ? { ...vars(LIST[i], 1), ...vars(CLIMB[i], 2) } : {}),
        } as CSSProperties;
        return (
          <rect
            key={i}
            className={animate ? 'vera-bar-climb' : undefined}
            x={ox + x * s}
            y={oy + y * s}
            width={w * s}
            height={20 * s}
            rx={10 * s}
            fill={i === 0 ? accent : ink}
            style={style}
          />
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
