import Link from 'next/link';
import type { Faq } from '@/lib/site';

export function Container({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`font-mono text-[13px] text-muted ${className}`}>{children}</div>;
}

export function PageHero({ eyebrow, title, accent, lede, children }: { eyebrow: string; title: string; accent?: string; lede: string; children?: React.ReactNode }) {
  return (
    <Container className="flex flex-wrap items-center gap-12 pb-16 pt-10 lg:pb-20">
      <div className="min-w-0 flex-[1_1_520px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-4 text-[clamp(60px,8.4vw,128px)] leading-[0.86]">
          {title}
          {accent && (
            <>
              <br />
              <span className="text-forest">{accent}</span>
            </>
          )}
        </h1>
        <p className="mt-7 max-w-[30em] text-[20px] leading-relaxed text-body sm:text-[21px]">{lede}</p>
      </div>
      {children && <div className="min-w-0 flex-[1_1_420px]">{children}</div>}
    </Container>
  );
}

export function SectionTitle({ children, as: Tag = 'h2', className = '' }: { children: React.ReactNode; as?: 'h2' | 'h3'; className?: string }) {
  return <Tag className={`font-display text-[clamp(40px,5vw,72px)] leading-[0.9] ${className}`}>{children}</Tag>;
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div>
      {faqs.map((f, i) => (
        <details key={f.q} className={`border-t-[1.5px] border-ink py-5 ${i === faqs.length - 1 ? 'border-b-[1.5px]' : ''}`}>
          <summary className="cursor-pointer text-[20px] font-semibold">{f.q}</summary>
          <p className="mt-3 text-[17px] leading-relaxed text-body">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title, href, label }: { title: React.ReactNode; href: string; label: string }) {
  return (
    <Container>
      <section data-reveal className="flex flex-wrap items-end justify-between gap-8 border-t-[1.5px] border-ink pb-24 pt-16">
        <h2 className="font-display flex-[1_1_520px] text-[clamp(44px,6vw,88px)] leading-[0.88]">{title}</h2>
        <Link href={href} className="btn btn-forest px-7 py-5 text-[18px]">
          {label}
        </Link>
      </section>
    </Container>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const text = items.join(' ✕ ') + ' ✕ ';
  return (
    <div className="overflow-hidden whitespace-nowrap border-y-[1.5px] border-ink bg-ink py-4 text-[var(--cream)]" aria-hidden="true">
      <div className="vera-marquee font-display inline-block text-[30px] font-bold tracking-[0.02em] sm:text-[34px]">
        {text}
        {text}
      </div>
    </div>
  );
}
