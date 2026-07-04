import type { StaticImageData } from 'next/image';
import aiMedicalReporting from '@/assets/images/ai-medical-reporting.jpg';
import logisticsOperationsMap from '@/assets/images/logistics-operations-map.jpg';
import operationsHero from '@/assets/images/suntek-operations-hero.jpg';
import aiApplications from '@/assets/images/solutions/ai-applications.jpg';
import digitalSignage from '@/assets/images/solutions/digital-signage.jpg';
import logisticsDistribution from '@/assets/images/solutions/logistics-distribution.jpg';
import mapBasedApplications from '@/assets/images/solutions/map-based-applications.jpg';
import meetingRoomReservation from '@/assets/images/solutions/meeting-room-reservation.jpg';
import mobileAppDevelopment from '@/assets/images/solutions/mobile-app-development.jpg';
import orderManagement from '@/assets/images/solutions/order-management.jpg';

export type VisualAsset = {
  src: StaticImageData;
  alt: string;
  label: {
    tr: string;
    en: string;
  };
};

export const operationsVisual: VisualAsset = {
  src: operationsHero,
  alt: 'Enterprise software architecture concept visual',
  label: {
    tr: 'Kurumsal yazılım mimarisi',
    en: 'Enterprise software architecture',
  },
};

export const medicalVisual: VisualAsset = {
  src: aiMedicalReporting,
  alt: 'AI powered medical reporting concept visual',
  label: {
    tr: 'AI destekli raporlama akışı',
    en: 'AI-powered reporting flow',
  },
};

export const logisticsVisual: VisualAsset = {
  src: logisticsOperationsMap,
  alt: 'Logistics and operation network concept visual',
  label: {
    tr: 'Sektörel operasyon ağı',
    en: 'Sector operation network',
  },
};

export const itemVisuals: Record<string, VisualAsset> = {
  'siparis-yonetimi': {
    src: orderManagement,
    alt: 'Order management operation flow concept visual',
    label: { tr: 'Siparişten teslimata operasyon akışı', en: 'Order-to-delivery operation flow' },
  },
  'order-management': {
    src: orderManagement,
    alt: 'Order management operation flow concept visual',
    label: { tr: 'Siparişten teslimata operasyon akışı', en: 'Order-to-delivery operation flow' },
  },
  'yapay-zeka-uygulamalari': {
    src: aiApplications,
    alt: 'AI applications data and decision intelligence concept visual',
    label: { tr: 'Veri, otomasyon ve karar zekâsı', en: 'Data, automation and decision intelligence' },
  },
  'ai-applications': {
    src: aiApplications,
    alt: 'AI applications data and decision intelligence concept visual',
    label: { tr: 'Veri, otomasyon ve karar zekâsı', en: 'Data, automation and decision intelligence' },
  },
  'mobil-uygulama-gelistirme': {
    src: mobileAppDevelopment,
    alt: 'Enterprise mobile application concept visual',
    label: { tr: 'Mobil deneyim ve kurumsal entegrasyon', en: 'Mobile experience and enterprise integration' },
  },
  'mobile-app-development': {
    src: mobileAppDevelopment,
    alt: 'Enterprise mobile application concept visual',
    label: { tr: 'Mobil deneyim ve kurumsal entegrasyon', en: 'Mobile experience and enterprise integration' },
  },
  'digital-signage': {
    src: digitalSignage,
    alt: 'Digital signage network management concept visual',
    label: { tr: 'Merkezi yayın ve ekran yönetimi', en: 'Central publishing and screen management' },
  },
  'toplanti-odasi-rezervasyonu': {
    src: meetingRoomReservation,
    alt: 'Meeting room reservation and smart office concept visual',
    label: { tr: 'Oda planlama ve kaynak görünürlüğü', en: 'Room planning and resource visibility' },
  },
  'meeting-room-reservation': {
    src: meetingRoomReservation,
    alt: 'Meeting room reservation and smart office concept visual',
    label: { tr: 'Oda planlama ve kaynak görünürlüğü', en: 'Room planning and resource visibility' },
  },
  'harita-tabanli-uygulamalar': {
    src: mapBasedApplications,
    alt: 'Map based route and location intelligence concept visual',
    label: { tr: 'Konum, rota ve saha zekâsı', en: 'Location, route and field intelligence' },
  },
  'map-based-applications': {
    src: mapBasedApplications,
    alt: 'Map based route and location intelligence concept visual',
    label: { tr: 'Konum, rota ve saha zekâsı', en: 'Location, route and field intelligence' },
  },
  'lojistik-dagitim': {
    src: logisticsDistribution,
    alt: 'Logistics distribution planning concept visual',
    label: { tr: 'Dağıtım, takip ve operasyon panelleri', en: 'Distribution, tracking and operation dashboards' },
  },
  'logistics-distribution': {
    src: logisticsDistribution,
    alt: 'Logistics distribution planning concept visual',
    label: { tr: 'Dağıtım, takip ve operasyon panelleri', en: 'Distribution, tracking and operation dashboards' },
  },
  'yapay-zeka-tibbi-raporlama': medicalVisual,
  'ai-medical-reporting': medicalVisual,
  'plaka-tanima-otopark-yonetimi': operationsVisual,
  'license-plate-parking-management': operationsVisual,
  'saglik': medicalVisual,
  'healthcare': medicalVisual,
  'lojistik-kargo': logisticsVisual,
  'logistics-cargo': logisticsVisual,
  'perakende-kurumsal-alanlar': {
    src: digitalSignage,
    alt: 'Retail and corporate screen network concept visual',
    label: { tr: 'Merkezi ekran ve temas noktası ağı', en: 'Central screen and touchpoint network' },
  },
  'retail-corporate-spaces': {
    src: digitalSignage,
    alt: 'Retail and corporate screen network concept visual',
    label: { tr: 'Merkezi ekran ve temas noktası ağı', en: 'Central screen and touchpoint network' },
  },
  'kurumsal-ofisler': operationsVisual,
  'corporate-offices': operationsVisual,
  'otopark-guvenlik': operationsVisual,
  'parking-security': operationsVisual,
};

export function getVisual(slug?: string): VisualAsset {
  if (slug && itemVisuals[slug]) return itemVisuals[slug];
  return operationsVisual;
}

export function getCollectionVisual(base: string): VisualAsset {
  if (base === 'urunler') return medicalVisual;
  if (base === 'sektorler') return logisticsVisual;
  return operationsVisual;
}
