# Ajan günlüğü

Araçlar Codex, ImageGen, Chromium/Playwright, Node test runner, Nuxt ve FFmpeg. Aşağıdakiler kullanıcı isteğinden türetilmiş iş adımlarının özetidir. Öğrenci tarafından yapılmış gibi gösterilen işlem yoktur.

| Adım | Ajan görevi | Değerlendirme ve düzeltme |
| --- | --- | --- |
| 1 | PDF'yi incele ve kapsamı çıkar | En az 15 sayfa ve bağımsız pencere gereksinimleri belirlendi. |
| 2 | Referansın açık menüsünü incele | Kategori ve bilgi sayfaları eşlendi. Özel ekranlara erişilmedi. |
| 3 | Özgün takı görselleri oluştur | Ürün çekimleri ayrılıp yerel WebP olarak kontrol edildi. |
| 4 | Express kataloğunu kur | İlk test ayrı ağ ortamından servise erişemedi. API aynı test sürecinde yeniden çalıştırıldı. |
| 5 | Fiyat ve filtreleri sınama | İndirimli fiyat ve Türkçe arama 14 API testiyle kontrol edildi. |
| 6 | Atom ve molekülleri ayır | Ürün kartı mağaza durumuna doğrudan erişmiyor. Olayları üst katman alıyor. |
| 7 | Oturum, sepet ve Firebase işlemlerini ayır | Yerel misafir sepeti girişte birleşti. Gerçek Firebase bağlantısı bekliyor. |
| 8 | Ödeme akışını doğrula | Kod 4242 ile sipariş üretildi. Ekspres gönderim özetine 99 TL eklendi. |
| 9 | Sayfa türlerini böl | Bazı bilgi sayfalarında ön yükleme 404 verdi. Tüm infos anahtarları prerender listesine eklendi. |
| 10 | Hedefe göre başlığı düzelt | Arama kutusu merkeze, marka sola taşındı ve kampanya bandı bordo yapıldı. |
| 11 | Şablonları biçimlendir ve derle | Çok satırlı dört olayda ayrım kayboldu. İfadeler düzeltildi ve tekrar derlendi. |
| 12 | Mobil ve masaüstü akışlarını dene | 390, 820, 1280 ve 1440 px genişlikleri incelendi. Mobil menü ve filtre açıldı. |
| 13 | Temiz kurulum ve teslim | Vite soketi kısıtlandı. npm start ile iki servis ve üretim derlemesi doğrulandı. |
| 14 | Tanıtım videosu oluştur | Ekranlar test oturumunda yakalandı. Açıklamalı, sessiz video 203 saniye. |

Ajanın yaptığı düzeltmeler tabloda listelendi. Öğrencinin kendi inceleme ve elle düzeltme kayıtları henüz bulunmuyor.

## 20 Aralık 2026 · V2

15. Referans ana sayfayı, kolye listesini ve ürün detayını yan yana incele. Ana bant ve kategori alanı değişti. Özgün kampanya ve takı görselleri kullanıldı.
16. Model, renk, ölçü ve hediye filtrelerini ekle. 17 API testi geçti. Aynı ölçüde farklı renkler ayrı sepet satırlarına taşındı.
17. Firebase Auth ve Firestore'u iki örnek hesapla emülatörde dene. İlk çalışmada sayfa yenilenince oturum kayboldu. Firebase ve demo yükleme blokları ayrıldı, tekrar kontrolde oturum korundu. Canlı proje testi yapılmadı.
18. Mobil Lighthouse ölçümünü iyileştir. Küçük görsel sürümleri, ön yükleme, statik sıkıştırma ve daha büyük dokunma hedefleri eklendi. Yerel performans ölçümü 70'ten 82'ye yükseldi.
19. Karşılaştırma videosu ile raporu güncelle. Yeni 192 saniyelik video ilk sürümün yerini alır ve yerel demo kullanır.

## V3 · 20 Aralık 2026

20. Kullanıcı ortak menüyü, erkek ürünlerini, favorileri ve Do It Yourself ekranını yeniden değerlendirmemi istedi. Referansın kamuya açık vitrinini ve tasarım akışını inceledim. Katalog için özgün takı görselleri hazırladım. Ticari marka dosyaları ve hedef API kullanılmadı.
21. Menüleri ayrı model gruplarına bağladım. Erkek bölümünü 20 ürünle yeniledim. Favorilere hesap menüsü ve sayaç ekledim. Atölye için 3 ürün grubu ve 6 model ekledim.
22. İlk testte taşlı yonca modeli Yonca filtresi dışında kaldı. Model sınıfını düzelttim ve testi tekrarladım. Renk ön izlemesinde doğal kaplamaya eklenen sarı filtreyi kaldırdım.
23. Tip denetimi, üretim derlemesi, 19 API testi, 454 adres kontrolü, Chromium alışveriş ve atölye testleri geçti. Firebase ve Lighthouse kontrolleri bu turda yinelenmedi. Katalog temsili, tasarım ön izlemesi iki boyutludur. Yeni sunum 4 dakika 24 saniyelik açıklamalı ekran görüntüsü videosudur.

## V3.1 · Sıralama ve filtreleme

Referans kategori arayüzünde dört sıralama seçeneği, tek bir yan panel ve onay kutulu hızlı filtreler gözlemlendi. Yerel katalog bu düzene uyarlandı. Mobilde alttan açılan panel, masaüstünde açılır seçim kutuları kullanılıyor. Taş bilgileri örnek katalog için oluşturuldu. Yeni ürün sırası katalogdaki ekleme sırasına dayanıyor. Fiyat aralığı, ölçü, model, marka ve indirimli ürünler panelde korunuyor. Firebase ayarları değiştirilmedi.
