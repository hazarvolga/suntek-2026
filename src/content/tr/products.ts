import type { ContentPage } from '../types';
export const products: ContentPage[] = [
  {
    slug:'yapay-zeka-tibbi-raporlama',title:'Yapay Zekâ Destekli Tıbbi Raporlama Asistanı',eyebrow:'Hazır Yazılım Ürünü',
    summary:'Patoloji ve radyoloji ekipleri için sesli dikta destekli rapor hazırlama ve metin düzenleme deneyimi.',
    problem:'Yoğun raporlama iş yükü, tekrar eden metin işlemleri ve standartlaştırma ihtiyacı klinik ekiplerin zamanını zorlar.',
    approach:'Sesli dikta, metin düzenleme önerileri ve kurumsal entegrasyon seçeneklerini mevcut iş akışına uygun biçimde ele alır.',
    outcomes:['Daha hızlı rapor hazırlama akışı','Daha tutarlı metin yapısı','Azalan tekrarlı iş yükü'],
    capabilities:['Sesli dikta','Metin düzenleme önerileri','Patoloji ve radyoloji akışları','Kurumsal entegrasyon'],
    questions:[
      {question:'Tıbbi raporlama asistanı nasıl çalışır?',shortAnswer:'Sesli dikta ve yapay zekâ destekli metin işleme ile rapor taslağı hazırlanmasına yardımcı olur.',detail:'Nihai klinik doğrulama ve onay yetkili sağlık profesyonelindedir.'},
      {question:'Hangi laboratuvarlar için uygundur?',shortAnswer:'Patoloji ve radyoloji raporlama süreçleri hedeflenir.',detail:'Uyumluluk, entegrasyon ve veri gereksinimleri kurum özelinde değerlendirilir.'},
      {question:'Mevcut sistemlere bağlanabilir mi?',shortAnswer:'Teknik erişim ve güvenlik koşulları uygunsa entegrasyon planlanabilir.',detail:'Kapsam demo ve teknik analiz sonrasında netleştirilir.'},
    ],claimStatus:'validated',seo:{title:'Yapay Zekâ Destekli Tıbbi Raporlama',description:'Patoloji ve radyoloji için sesli dikta destekli raporlama asistanı.'},
  },
  {
    slug:'plaka-tanima-otopark-yonetimi',title:'Plaka Tanıma ve Otopark Yönetimi',eyebrow:'Hazır Yazılım Ürünü',
    summary:'Araç giriş çıkışı, yetkilendirme, abonelik, kayıt takibi ve raporlamayı merkezileştiren otopark çözümü.',
    problem:'Manuel araç kontrolü ve dağınık kayıtlar geçişleri yavaşlatır ve operasyon görünürlüğünü azaltır.',
    approach:'Plaka algılama verisini yetki, ziyaretçi, abonelik ve raporlama akışlarıyla tek yönetim panelinde birleştirir.',
    outcomes:['Kontrollü erişim','Hızlı araç geçişi','Kayıtlı ve izlenebilir operasyon'],
    capabilities:['Otomatik plaka algılama','Giriş çıkış kaydı','Abone ve ziyaretçi yönetimi','Merkezi raporlama'],
    questions:[
      {question:'Plaka tanıma sistemi neyi yönetir?',shortAnswer:'Araç geçişi, yetki, abonelik, ziyaretçi ve kayıt süreçlerini yönetir.',detail:'Saha donanımı ve yazılım kapsamı keşif sonrasında belirlenir.'},
      {question:'Mevcut otoparka entegre olur mu?',shortAnswer:'Uygun bariyer, kamera ve sistem arayüzleriyle entegrasyon değerlendirilebilir.',detail:'Uyumluluk teknik keşif sırasında doğrulanır.'},
      {question:'Birden fazla lokasyon yönetilebilir mi?',shortAnswer:'Merkezi yönetim ihtiyacı çözüm kapsamına alınabilir.',detail:'Lokasyon, rol ve raporlama modeli proje analizinde netleştirilir.'},
    ],claimStatus:'validated',seo:{title:'Plaka Tanıma ve Otopark Yönetimi',description:'Araç erişimi ve otopark operasyonları için merkezi yönetim çözümü.'},
  },
];
