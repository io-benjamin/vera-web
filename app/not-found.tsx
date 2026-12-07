import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Container } from '@/components/Blocks';
import './(site)/site.css';

export default function NotFound() {
  return (
    <div className="site min-h-screen">
      <Header />
      <main id="main">
        <Container className="pb-28 pt-16">
          <div className="font-mono text-[13px] text-muted">404</div>
          <h1 className="font-display mt-4 text-[clamp(56px,8vw,120px)] leading-[0.86]">This page<br /><span className="text-forest">isn&apos;t on the map.</span></h1>
          <p className="mt-6 text-[20px] text-body">The page you&apos;re looking for moved or never existed.</p>
          <Link href="/" className="btn btn-ink mt-8">Back to home</Link>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
