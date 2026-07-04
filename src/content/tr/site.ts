import type { SiteContent } from '../types';

export const siteContent: SiteContent = {
  brand: 'Suntek',
  hero: {
    eyebrow: 'Kurumsal Yazılım / Hazır Ürünler',
    title: 'Operasyonunuzu akıllı yazılım sistemleriyle ileri taşıyın.',
    summary: 'Yapay zekâdan sipariş ve lojistik yönetimine; hazır ürünleri devreye alıyor veya ihtiyacınıza özel uçtan uca sistemler geliştiriyoruz.',
  },
  primaryCta: 'Projenizi Konuşalım',
  secondaryCta: 'Demo Talep Edin',
  differentiators: [
    { title: 'Sektörel uzmanlık', description: 'Farklı operasyonların ihtiyaçlarına uygun yazılım mimarileri geliştiririz.' },
    { title: 'Uçtan uca yaklaşım', description: 'Analiz, tasarım, geliştirme, entegrasyon ve destek süreçlerini birlikte yürütürüz.' },
    { title: 'Ölçeklenebilir sistemler', description: 'Büyüyen operasyonlara uyum sağlayan esnek yapılar tasarlarız.' },
    { title: 'Yapay zekâ odağı', description: 'Süreçleri hızlandıran ve karar almayı destekleyen uygulamalar geliştiririz.' },
    { title: 'Ürün ve özel geliştirme', description: 'İhtiyaca göre hazır ürünü devreye alır veya kuruma özel çözüm geliştiririz.' },
  ],
  process: ['Analiz', 'Tasarım', 'Geliştirme', 'Entegrasyon', 'Destek'],
};
