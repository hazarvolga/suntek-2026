import Link from 'next/link';

export default function RootPage() {
  return (
    <main className="hero">
      <div className="section-inner">
        <p className="eyebrow">Suntek</p>
        <h1>Choose a language.</h1>
        <p className="lead">This v02 workspace is prepared for Turkish and English from the first commit.</p>
        <div className="cta-row">
          <Link className="button" href="/tr">Türkçe</Link>
          <Link className="button secondary" href="/en">English</Link>
        </div>
      </div>
    </main>
  );
}
