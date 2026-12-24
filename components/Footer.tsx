import Link from 'next/link';
import Logo from '@/components/Logo';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-ink text-on-dark">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-10 px-5 py-14 sm:px-8 lg:px-14">
        <div>
          <Logo size={52} tone="dark" />
          <p className="mt-4 max-w-sm text-[17px] leading-relaxed">{site.tagline}</p>
        </div>
        <div className="text-[15px] sm:text-right">
          <p className="font-mono text-[13px]">Based in {site.city}, {site.region}</p>
          <p className="mt-2">
            <a href={`mailto:${site.email}`} className="link-underline text-[var(--cream)]">{site.email}</a>
            {site.phone && (
              <>
                {' · '}
                <a href={`tel:${site.phoneTel}`} className="link-underline text-[var(--cream)]">{site.phone}</a>
              </>
            )}
          </p>
        </div>
      </div>
      <div className="border-t border-dark-line">
        <div className="font-mono mx-auto flex max-w-[1280px] flex-wrap justify-between gap-3 px-5 py-5 text-[12px] sm:px-8 lg:px-14">
          <span>© {new Date().getFullYear()} Vera</span>
          <span className="flex gap-5">
            <Link href="/privacy" className="text-[var(--cream)] no-underline hover:underline">Privacy</Link>
            <a href="/portal" className="text-[var(--cream)] no-underline hover:underline">Client login</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
