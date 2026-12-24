'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { nav } from '@/lib/site';
import Logo from '@/components/Logo';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-14">
        <Link href="/" className="no-underline" aria-label="Vera home">
          <Logo size={48} animate={pathname === '/'} />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] font-medium md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link" aria-current={isActive(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {/* Plain <a>: the portal has its own layout and sign-in middleware. */}
          <a href="/portal" className="nav-link hidden text-[15px] font-medium lg:block">
            Client login
          </a>
          <span className="hidden sm:block">
            <Link href="/contact" className="btn btn-ink text-[15px]">
              Get in touch
            </Link>
          </span>
          <button
            type="button"
            className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-[10px] border border-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line px-5 pb-6 sm:px-8 md:hidden">
          <ul className="flex flex-col">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="font-display block border-b border-line py-4 text-3xl no-underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="/portal" className="font-display block border-b border-line py-4 text-3xl no-underline">
                Client login
              </a>
            </li>
            <li className="pt-5">
              <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-forest w-full">
                Get in touch
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
