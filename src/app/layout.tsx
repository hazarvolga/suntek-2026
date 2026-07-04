import type { Metadata } from 'next';
import '@/styles/index.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.suntek.com.tr'),
  title: {
    default: 'Suntek İleri Teknolojiler',
    template: '%s | Suntek',
  },
  description: 'Suntek İleri Teknolojiler kurumsal yazılım, hazır ürün ve sektörel çözüm mimarileri.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
