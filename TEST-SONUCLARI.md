# CHIC Atelier • Yerel test raporu

19 Aralık 2026 | Sürüm 8b03514 | Nuxt üretim sunucusu, Express ve Chromium

Yerel demo verileri kullanıldı. Uygulamanın kodunda değişiklik yapılmadı. İncelenen senaryoların son çalıştırmasında hata görülmedi. Tarayıcı testi yeni bir geçici profille çalışır.

## Sonuçlar

- 14 API testi geçti. Katalog ve detay uçları, filtre, sıralama, sayfalama ile hatalı sorgu ve eksik kayıt yanıtları kontrol edildi.
- 312 yerel adres HTTP yanıtı verdi. Liste, ana sayfa bağlantıları ve eklenen ürün, mağaza, blog, hesap ve ödeme yollarından oluşuyor. CSR sayfalarında bu kontrol yalnızca başlangıç HTML yanıtını ölçer.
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

Testler çalışma alanındaki proje kopyasında yapıldı. Kullanıcının Windows ortamı, fiziksel mobil cihazlar, diğer tarayıcılar, canlı Firebase Auth ve Firestore kuralları sınanmadı. İkinci hesap kontrolü yalnızca arayüzde adres ve siparişlerin ayrılmasını doğrular. Referans siteyle her bağlantının ve görselin birebir eşliği bu sonuçlardan çıkarılamaz.

## Tekrar çalıştırma

Proje klasöründe npm start ile uygulamayı açık tutun. ZIP içindeki tests klasörünü proje köküne ekleyin. Mevcut api.mjs ve routes.py aynı sürümde zaten vardır. İkinci terminalde API testleri için npm test çalıştırın. Python 3 ve Playwright yalnızca ek testler için gerekir.

```bat
python -m pip install playwright
python -m playwright install chromium
python tests/routes.py
python tests/browser.py
```
