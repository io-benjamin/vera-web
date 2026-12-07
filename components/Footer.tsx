import Link from 'next/link';
import { footerNav, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-ink text-on-dark">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:px-14">
        <div>
          <div className="font-display text-[56px] leading-none text-[var(--cream)]">Vera</div>
          <p className="mt-4 max-w-sm text-[17px] leading-relaxed">{site.tagline}</p>
          <p className="font-mono mt-6 text-[13px]">
            Based in {site.city}, {site.region} · Serving Chesterfield, Richmond and beyond
          </p>
          <p className="mt-2 text-[15px]">
            <a href={`mailto:${site.email}`} className="link-underline text-[var(--cream)]">{site.email}</a>
            {site.phone && (
              <>
                {' · '}
                <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="link-underline text-[var(--cream)]">{site.phone}</a>
              </>
            )}
          </p>
        </div>
        {footerNav.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-mono text-[13px] uppercase tracking-[0.08em] text-mint">{col.title}</h2>
            <ul className="mt-4 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1 text-[16px] text-[var(--cream)] no-underline hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-dark-line">
        <div className="font-mono mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3 px-5 py-5 text-[12px] sm:px-8 lg:px-14">
          <span>© {new Date().getFullYear()} Vera. Organic search only, no ads.</span>
          <Link href="/portal" className="text-[var(--cream)] no-underline hover:underline">Client login</Link>
        </div>
      </div>
    </footer>
  );
}
