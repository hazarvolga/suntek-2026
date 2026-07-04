import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="hero" data-page-ready="true">
      <div className="section-inner">
        <p className="eyebrow">404</p>
        <h1>Page not found.</h1>
        <p className="lead">The page you are looking for may have moved.</p>
        <div className="cta-row">
          <Link className="button" href="/tr">Türkçe ana sayfa</Link>
          <Link className="button secondary" href="/en">English home</Link>
        </div>
      </div>
    </main>
  );
}
