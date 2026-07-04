import type { ContentPage } from '../types';
const rows = [
 ['saglik','Sağlık','Raporlama, laboratuvar ve kurum içi dijital iş akışları için sağlık operasyonlarına uygun yazılım çözümleri.','Yoğun bilgi akışı ve kritik süreçler tutarlı, izlenebilir dijital deneyimler gerektirir.',['Tıbbi raporlama','Mobil uygulamalar','Digital signage']],
 ['lojistik-kargo','Lojistik ve Kargo','Dağıtım, rota, teslimat ve operasyon panelleriyle lojistik süreçlere görünürlük kazandırın.','Parçalı saha verisi planlama kalitesini ve teslimat görünürlüğünü azaltır.',['Lojistik dağıtım','Harita uygulamaları','Mobil uygulamalar']],
 ['perakende-kurumsal-alanlar','Perakende ve Kurumsal Alanlar','Ekran, sipariş ve mobil deneyimleri merkezi olarak yöneten çözümler.','Dağıtık temas noktaları içerik ve operasyon tutarlılığını zorlaştırır.',['Digital signage','Sipariş yönetimi','Mobil uygulamalar']],
 ['kurumsal-ofisler','Kurumsal Ofisler','Toplantı odaları, kurum içi ekranlar ve yönetim panelleriyle kaynak kullanımını iyileştirin.','Rezervasyon ve iç iletişim süreçleri görünür olmadığında kaynaklar verimsiz kullanılır.',['Toplantı odası rezervasyonu','Digital signage','Yönetim panelleri']],
 ['otopark-guvenlik','Otopark ve Güvenlik','Araç tanıma, erişim ve yetkilendirme süreçlerini kayıt altına alan çözümler.','Manuel geçiş ve dağınık kayıtlar güvenli ve hızlı erişimi zorlaştırır.',['Plaka tanıma','Araç yetkilendirme','Merkezi raporlama']],
] as const;
export const sectors: ContentPage[] = rows.map(([slug,title,summary,problem,capabilities])=>({
 slug,title,eyebrow:'Sektörel Çözüm',summary,problem,
 approach:'İlgili ürün ve özel geliştirme kabiliyetlerini sektörün operasyon, kullanıcı ve entegrasyon ihtiyaçlarına göre bir araya getiririz.',
 outcomes:['Operasyon görünürlüğü','Daha verimli planlama','İhtiyaca uygun dijital iş akışı'],capabilities:[...capabilities],
 questions:[
  {question:`${title} için hangi çözümler sunuluyor?`,shortAnswer:capabilities.join(', ')+ ' ihtiyaçları birlikte ele alınabilir.',detail:'Kesin kapsam kurumun mevcut süreci ve hedeflerine göre belirlenir.'},
  {question:'Çözüm kuruma özel uyarlanabilir mi?',shortAnswer:'Evet; roller, entegrasyonlar ve iş kuralları uyarlanabilir.',detail:'Hazır ürün ve özel geliştirme dengesi analiz aşamasında kurulur.'},
  {question:'Projeye nasıl başlanır?',shortAnswer:'İlk adım operasyon ve ihtiyaç analizidir.',detail:'Görüşme sonrasında kapsam, entegrasyonlar ve uygulama yaklaşımı netleştirilir.'},
 ],claimStatus:'validated',seo:{title:`${title} Yazılım Çözümleri`,description:summary},
}));
