import type { ContentPage } from '../types';

const createQuestions = (title: string, subject: string) => [
  { question: `${title} hangi ihtiyacı karşılar?`, shortAnswer: `${subject} süreçlerini tek ve izlenebilir bir yapıda yönetmeye yardımcı olur.`, detail: 'Kapsam, mevcut iş akışları ve entegrasyon ihtiyaçları analiz edildikten sonra belirlenir.' },
  { question: 'Mevcut sistemlerle entegre olabilir mi?', shortAnswer: 'Uygun API ve veri erişimi bulunan kurumsal sistemlerle entegrasyon planlanabilir.', detail: 'Entegrasyon kapsamı analiz aşamasında veri kaynakları, yetkiler ve güvenlik gereksinimleriyle birlikte netleştirilir.' },
  { question: 'Kuruma özel uyarlanabilir mi?', shortAnswer: 'Evet; roller, iş kuralları, ekranlar ve raporlar operasyonunuza göre yapılandırılabilir.', detail: 'Hazır bileşenler ile özel geliştirme dengesi süre, maliyet ve sürdürülebilirlik hedeflerine göre kurulur.' },
];

const data = [
  ['siparis-yonetimi','Uçtan Uca Sipariş Yönetimi','Siparişin alınmasından teslimat ve raporlamaya kadar operasyonu görünür hale getiren sistemler.','Dağınık sipariş, stok ve teslimat verileri gecikmelere ve manuel takibe yol açar.','Sipariş, stok, iş akışı, entegrasyon ve durum izlemeyi tek yönetim deneyiminde birleştiririz.',['Anlık operasyon görünürlüğü','Daha az manuel takip','Ölçeklenebilir iş akışı'],['Sipariş akışları','Stok takibi','Durum izleme','Raporlama']],
  ['yapay-zeka-uygulamalari','Yapay Zekâ Uygulamaları','Veri odaklı karar desteği, otomatik raporlama, doğal dil işleme ve akıllı asistan çözümleri.','Tekrarlanan bilgi işleri ve dağınık veriler ekiplerin karar hızını düşürür.','Doğrulanabilir kullanım senaryolarını veri, kullanıcı ve sistem akışlarıyla birlikte tasarlarız.',['Daha hızlı bilgi işleme','Tutarlı çıktılar','Karar desteği'],['Doğal dil işleme','Akıllı asistanlar','Otomatik raporlama','Sesli dikta']],
  ['mobil-uygulama-gelistirme','Mobil Uygulama Geliştirme','Saha ekipleri, müşteriler ve kurum içi kullanıcılar için güvenli iOS ve Android deneyimleri.','Masaüstüne bağlı süreçler sahada veri kaybı ve gecikme yaratır.','Mobil kullanım senaryolarını çevrim içi ve saha koşullarına uygun iş akışlarıyla geliştiririz.',['Sahada hızlı işlem','Kesintisiz kullanıcı deneyimi','Merkezi veri akışı'],['iOS ve Android','Rol bazlı deneyim','Bildirimler','Kurumsal entegrasyon']],
  ['digital-signage','Digital Signage Yönetimi','Mağaza, ofis, hastane, fabrika ve kamusal ekran içeriklerini merkezden yönetin.','Dağıtık ekranların içerik ve yayın takibi operasyonel yük oluşturur.','İçerik planlama, zamanlama, cihaz yönetimi ve uzaktan yayın kontrolünü tek panelde toplarız.',['Merkezi yayın kontrolü','Tutarlı içerik','Daha hızlı güncelleme'],['İçerik planlama','Zamanlama','Cihaz yönetimi','Uzaktan yayın']],
  ['toplanti-odasi-rezervasyonu','Toplantı Odası Rezervasyonu','Oda uygunluğu, takvim entegrasyonu ve kullanım raporlarıyla kaynak planlamasını kolaylaştırın.','Görünmeyen doluluk ve çakışan rezervasyonlar ofis kaynaklarını verimsiz kullanır.','Rezervasyon, ekran bildirimi, takvim ve raporlamayı ortak bir akışta birleştiririz.',['Daha az çakışma','Kolay planlama','Ölçülebilir kullanım'],['Oda uygunluğu','Takvim entegrasyonu','Ekran bildirimleri','Kullanım raporları']],
  ['harita-tabanli-uygulamalar','Harita Tabanlı Uygulamalar','Konum verisiyle çalışan saha, rota, bölge ve takip süreçleri için görsel uygulamalar.','Konuma bağlı operasyonlar harita bağlamı olmadan zor izlenir ve planlanır.','Konum verisini iş kuralları, saha görevleri ve analizlerle kullanılabilir bir operasyona dönüştürürüz.',['Görsel operasyon takibi','Daha iyi bölge planlama','Saha görünürlüğü'],['Harita katmanları','Rota planlama','Bölge yönetimi','Konum analizi']],
  ['lojistik-dagitim','Kargo ve Lojistik Dağıtım','Planlama, takip, teslimat yönetimi ve raporlama modülleriyle dağıtım operasyonunu yönetin.','Parçalı takip ve geç gelen teslimat bilgisi maliyet ve hizmet kalitesi üzerinde baskı oluşturur.','Planlama, saha hareketleri, teslimat durumu ve operasyon panellerini ortak veri akışında toplarız.',['Anlık görünürlük','Verimli planlama','Maliyet kontrolü'],['Dağıtım planlama','Teslimat takibi','Operasyon panelleri','Raporlama']],
] as const;

export const solutions: ContentPage[] = data.map(([slug,title,summary,problem,approach,outcomes,capabilities]) => ({
  slug,title,eyebrow:'Özel Yazılım Çözümü',summary,problem,approach,outcomes:[...outcomes],capabilities:[...capabilities],
  questions:createQuestions(title,title),claimStatus:'validated',
  seo:{title,description:summary},
}));
