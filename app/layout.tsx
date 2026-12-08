import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { site } from '@/lib/site';
import './globals.css';

// Fonts are self-hosted (latin subset, SIL OFL, from Fontsource). next/font/google
// started failing to fetch Google's font files on builds, which broke deploys.
const display = localFont({
  src: [
    { path: './fonts/big-shoulders-display-latin-700-normal.woff2', weight: '700' },
    { path: './fonts/big-shoulders-display-latin-900-normal.woff2', weight: '900' },
  ],
  variable: '--font-display',
  display: 'swap',
});
const body = localFont({
  src: [
    { path: './fonts/inter-tight-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/inter-tight-latin-500-normal.woff2', weight: '500' },
    { path: './fonts/inter-tight-latin-600-normal.woff2', weight: '600' },
  ],
  variable: '--font-body',
  display: 'swap',
});
const mono = localFont({
  src: [
    { path: './fonts/jetbrains-mono-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/jetbrains-mono-latin-600-normal.woff2', weight: '600' },
  ],
  variable: '--font-mono',
  display: 'swap',
  // Small labels only: load it normally so it doesn't compete with the headline font.
  preload: false,
});
const logo = localFont({ src: './fonts/Outfit-600.woff2', weight: '600', variable: '--font-logo', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Vera | Local SEO and Practical AI for Small Business in Chester & Richmond, VA',
    template: '%s | Vera',
  },
  description: site.description,
  applicationName: site.name,
  icons: { icon: '/favicon.svg', apple: '/apple-icon.png' },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US', url: site.url },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = {
  themeColor: '#efebdf',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${logo.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
