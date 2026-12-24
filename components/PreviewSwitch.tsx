import Link from 'next/link';

// Lets Ben flip between the two homepage options on preview deployments. Never shown on the live site.
export default function PreviewSwitch({ current }: { current: 'a' | 'b' }) {
  if (process.env.VERCEL_ENV === 'production') return null;
  const item = (on: boolean) => `rounded-full px-4 py-2 no-underline ${on ? 'bg-[var(--mint)] text-ink' : 'text-[var(--cream)]'}`;
  return (
    <nav aria-label="Preview options" className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 whitespace-nowrap rounded-full bg-ink p-1 text-[14px] font-semibold shadow-lg">
      <Link href="/" className={item(current === 'a')} aria-current={current === 'a' ? 'page' : undefined}>Current hero</Link>
      <Link href="/option-b" className={item(current === 'b')} aria-current={current === 'b' ? 'page' : undefined}>New hero</Link>
    </nav>
  );
}
