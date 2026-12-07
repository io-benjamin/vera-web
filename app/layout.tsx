import type { Metadata, Viewport } from 'next';
import { Big_Shoulders_Display, Inter_Tight, JetBrains_Mono, Outfit } from 'next/font/google';
import { site } from '@/lib/site';
import './globals.css';

const display = Big_Shoulders_Display({ subsets: ['latin'], weight: ['700', '900'], variable: '--font-display', display: 'swap' });
const body = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });
const logo = Outfit({ subsets: ['latin'], weight: ['600'], variable: '--font-logo', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-mono', display: 'swap' });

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
