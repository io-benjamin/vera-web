'use client';

import { useState } from 'react';
import { pricing } from '@/lib/site';

type Key = keyof typeof pricing;

export default function PricingTabs() {
  const [tab, setTab] = useState<Key>('start');
  const keys = Object.keys(pricing) as Key[];
  const plans = pricing[tab].plans;

  return (
    <div>
      <div role="tablist" aria-label="Service" className="inline-flex flex-wrap border-[1.5px] border-ink">
        {keys.map((k) => (
          <button
            key={k}
            type="button"
            role="tab"
            id={`tab-${k}`}
            aria-selected={tab === k}
            aria-controls="plans-panel"
            onClick={() => setTab(k)}
            className={`min-h-12 px-5 py-3 text-[15px] font-semibold transition-colors ${tab === k ? 'bg-ink text-[var(--cream)]' : 'hover:bg-[var(--line-soft)]'}`}
          >
            {pricing[k].label}
          </button>
        ))}
      </div>
      <div id="plans-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {plans.map((p, i) => {
          const top = i === plans.length - 1;
          return (
            <article
              key={tab + p.name}
              className={`flex flex-col border-[1.5px] border-ink p-6 ${top ? 'bg-ink text-[var(--cream)]' : 'bg-paper'}`}
              style={{ minHeight: 280 + i * 60, transition: 'min-height 500ms cubic-bezier(.2,.8,.2,1)' }}
            >
              <div className="font-mono text-[12px] uppercase tracking-[0.08em] opacity-80">Rung {i + 1} · {p.kind}</div>
              <h3 className="font-display mt-2.5 text-[40px] leading-[0.95]">{p.name}</h3>
              <div className="font-display mt-1 text-[48px] leading-none">{p.price}</div>
              {p.per && <div className="mt-1 text-[15px] font-medium">{p.per}</div>}
              <p className="mt-4 text-[16px] leading-normal">{p.desc}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
