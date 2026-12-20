# CHIC Atelier • Yerel test raporu

20 Aralık 2026 | V3 | Nuxt üretim sunucusu, Express ve Chromium

Yerel demo verileri kullanıldı. Yeni arayüz ve filtreler test edildi. İncelenen senaryoların son çalıştırmasında hata görülmedi. Tarayıcı testi yeni bir geçici profille çalışır.

## Sonuçlar

- 19 API testi geçti. Katalog ve detay uçları, filtre, sıralama, sayfalama ile hatalı sorgu ve eksik kayıt yanıtları kontrol edildi.
- 454 yerel adres HTTP yanıtı verdi. Liste, ana sayfa bağlantıları ve eklenen ürün, mağaza, blog, hesap ve ödeme yollarından oluşuyor. CSR sayfalarında bu kontrol yalnızca başlangıç HTML yanıtını ölçer.
- 16 tarayıcı kontrol grubu geçti. Birim fiyatı 1.600 TL olan iki ölçüde toplam üç kolye 4.800 TL tuttu. Tek adetli satır silinince 3.200 TL kaldı. Ekspres kargo seçildikten sonra hem özette hem sipariş detayında 3.299 TL görüldü.
- Ana sayfa, kategori, ürün detayı ve adresler sayfası dört genişlikte yatay taşma açısından ölçüldü.
- İlk otomasyon denemelerinde giriş URL'si ve kargo ekranı için bekleme koşulları düzeltildi. Aşağıdaki kayıt son koşuya aittir.

## Chromium kontrol günlüğü

- Misafir yönlendirmesi ve yanlış şifre
- İki farklı ölçü, adet, toplam ve yenileme
- Satır silme ve giriş sonrası sepet aktarımı
- Geçersiz ve geçerli telefon numarası
- Ekspres kargo, hatalı kod, eksik onay ve geçerli ödeme
- İptal, iade, boş sepet koruması
- Yeni üyelikte önceki hesabın adres ve siparişlerinin görünmemesi
- 320px genişliğinde dört sayfada yatay taşma kontrolü
- 390px genişliğinde dört sayfada yatay taşma kontrolü
- 820px genişliğinde dört sayfada yatay taşma kontrolü
- 1280px genişliğinde dört sayfada yatay taşma kontrolü
- Mobil menü, boş sonuç, filtre sıfırlama ve sayfalama
- Türkçe arama, hızlı bakış ve kalıcı favori ekleme/silme
- Çerez tercihinin sayfa değişiminde saklanması
- Geçersiz sayfa, ürün ve kategori için 404
- Konsol ve hidrasyon

## Kapsam sınırı

Testler çalışma alanındaki proje kopyasında yapıldı. Kullanıcının Windows ortamı, fiziksel mobil cihazlar, diğer tarayıcılar, canlı Firebase Auth ve Firestore kuralları sınanmadı. İkinci hesap kontrolü kullanıcı verilerinin arayüzde ayrıldığını doğrular. Kuralların tüm ret koşulları ayrıca sınanmadı. Referans siteyle her bağlantının ve görselin birebir eşliği bu sonuçlardan çıkarılamaz.

## Tekrar çalıştırma

Proje klasöründe npm start ile uygulamayı açık tutun. Testler tests klasöründedir. İkinci terminalde API testleri için npm test çalıştırın. Python 3 ve Playwright yalnızca ek testler için gerekir.

```bat
python -m pip install playwright
python -m playwright install chromium
python tests/routes.py
python tests/browser.py
python tests/variants.py
python tests/studio.py
```


## Ek testler

- python tests/variants.py ile model ve materyal rengi filtreleri ve aynı ölçüdeki iki rengin yenileme sonrası ayrı kalması doğrulandı.
- Tüm 217 ürün için görsel dosyası kontrolü yapıldı. 116 alt menüde dönen ürün kimlikleri kategori ve model eşleştirmeleriyle karşılaştırıldı.
- 9 menü, 5 ana sayfa sekmesi, erkek deri bileklik grubu, kalp sayacı ve favori silme işlemleri geçti. Kişiye özel iki farklı isim ve sembol ile satır ayrımı test edildi. Dört ekran ayrıca 320, 390, 820, 1052 ve 1360 pikselde denendi.
- npm run check ve npm run build geçti.

## Önceki sürümün ölçümleri

Aşağıdakiler V2 sonuçlarıdır. V3 için yeniden ölçülmedi.

- Firebase emülatöründe tests/firebase_demo.py ile üyelik, yorum, sepet, favori, adres, sipariş ve farklı hesapla giriş kontrol edildi. Emülatör ayarı README içinde bulunur.
- npm run check, npm run generate ve npm run build başarıyla tamamlandı.
- Mobil Lighthouse 12, localhost:3000 ana sayfası, Chromium, yerel demo. Performans 82, erişilebilirlik 100, iyi uygulamalar 100, SEO 100. LCP 4,4 saniye. İlk performans ölçümü 70 idi. Tek bir laboratuvar çalışmasının puanları diğer cihazlarda değişebilir.

## V3.1 · Sıralama ve filtreleme

Nuxt tip kontrolü, üretim derlemesi, 21 API testi, tests/browser.py, tests/variants.py ve tests/filters.py geçti. Chromium üzerinde 1440 ve 390 pikselde panel, alt seçim, canlı sonuç sayısı, sayfa yenileme, temizleme ve filtreleri koruyarak sıralama kontrol edildi. Gerçek katalogdaki seçenek sayıları veya mobil cihazlar üzerinde birebir eşlik doğrulanmadı.
