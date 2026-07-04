import TransitionLink from '@/components/navigation/TransitionLink';
import type { Locale } from '@/content';

const footerContent = {
  tr: {
    brand: 'Suntek',
    headline: 'İş süreçlerini çalışan yazılım sistemlerine dönüştüren teknoloji ortağınız.',
    company: 'Suntek İleri Teknolojiler A.Ş.',
    primaryCta: 'Projenizi Konuşalım',
    secondaryCta: 'Ürünleri İnceleyin',
    demoCta: 'Demo Talep Edin',
    navLabel: 'Footer navigasyon',
    rights: '© 2026 Suntek İleri Teknolojiler A.Ş. Tüm hakları saklıdır.',
    version: 'SEO / GEO / AEO uyumlu Türkçe ve İngilizce v02 mimari sürümü.',
    links: [
      ['Çözümler', '/cozumler'],
      ['Ürünler', '/urunler'],
      ['Sektörler', '/sektorler'],
      ['Kurumsal', '/kurumsal'],
      ['İletişim', '/iletisim'],
    ],
    offices: [
      {
        title: 'Genel Merkez',
        address: 'Küçükbakkalköy Mah. Kocasinan Cad. Selvili Sok, Canan Business Center No:4 K:10 D:68 34755',
        district: 'Ataşehir / İstanbul / Türkiye',
        phone: '+90 (216) 232 22 30',
        href: 'tel:+902162322230',
      },
      {
        title: 'Ofis Finans',
        address: 'Küçükbakkalköy Mah. Kayışdağı Cad Serdar Sok No:2 /8 34755',
        district: 'Ataşehir / İstanbul / Türkiye',
        phone: '+90 (216) 232 22 30',
        href: 'tel:+902162322230',
      },
    ],
  },
  en: {
    brand: 'Suntek',
    headline: 'Your technology partner turning business processes into working software systems.',
    company: 'Suntek Advanced Technologies Inc.',
    primaryCta: 'Discuss Your Project',
    secondaryCta: 'Explore Products',
    demoCta: 'Request a Demo',
    navLabel: 'Footer navigation',
    rights: '© 2026 Suntek Advanced Technologies Inc. All rights reserved.',
    version: 'SEO / GEO / AEO-ready Turkish and English v02 architecture release.',
    links: [
      ['Solutions', '/cozumler'],
      ['Products', '/urunler'],
      ['Sectors', '/sektorler'],
      ['Corporate', '/kurumsal'],
      ['Contact', '/iletisim'],
    ],
    offices: [
      {
        title: 'Head Office',
        address: 'Küçükbakkalköy Mah. Kocasinan Cad. Selvili Sok, Canan Business Center No:4 K:10 D:68 34755',
        district: 'Ataşehir / Istanbul / Türkiye',
        phone: '+90 (216) 232 22 30',
        href: 'tel:+902162322230',
      },
      {
        title: 'Finance Office',
        address: 'Küçükbakkalköy Mah. Kayışdağı Cad Serdar Sok No:2 /8 34755',
        district: 'Ataşehir / Istanbul / Türkiye',
        phone: '+90 (216) 232 22 30',
        href: 'tel:+902162322230',
      },
    ],
  },
} as const;

export default function Footer({ locale }: { locale: Locale }) {
  const t = footerContent[locale];

  return (
    <footer className="site-footer">
      <div className="section-inner">
        <div className="footer-top">
          <div className="footer-cta">
            <p className="eyebrow">{t.brand}</p>
            <h2>{t.headline}</h2>
            <p>{t.company}</p>
            <div className="footer-cta-row">
              <TransitionLink className="button" href={`/${locale}/iletisim?intent=project`}>
                {t.primaryCta}
              </TransitionLink>
              <TransitionLink className="button secondary" href={`/${locale}/urunler`}>
                {t.secondaryCta}
              </TransitionLink>
            </div>
          </div>

          <nav className="footer-nav" aria-label={t.navLabel}>
            {t.links.map(([label, href]) => (
              <TransitionLink className="footer-link-row" href={`/${locale}${href}`} key={href}>
                <span>{label}</span>
                <span aria-hidden="true">→</span>
              </TransitionLink>
            ))}
            <TransitionLink className="footer-link-row" href={`/${locale}/iletisim?intent=demo`}>
              <span>{t.demoCta}</span>
              <span aria-hidden="true">→</span>
            </TransitionLink>
          </nav>
        </div>

        <div className="footer-offices">
          {t.offices.map(office => (
            <address className="footer-office" key={office.title}>
              <div className="footer-office-heading">
                <div>
                  <p className="eyebrow">{office.title}</p>
                  <p className="footer-office-address">{office.address}</p>
                  <p className="footer-office-district">{office.district}</p>
                </div>
                <span aria-hidden="true">↝</span>
              </div>
              <a className="footer-phone" href={office.href}>
                {office.phone}
              </a>
            </address>
          ))}
        </div>

        <div className="footer-bottom">
          <p>{t.rights}</p>
          <p>{t.version}</p>
        </div>
      </div>
    </footer>
  );
}
