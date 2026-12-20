# CHIC Atelier · Proje raporu

## Amaç ve mimari

So CHIC örneğinde arama, filtreleme, ölçü ve renk seçimi ile sipariş takibini kapsayan bir eğitim mağazası geliştirildi. Görseller ve marka özgün üretildi. Nuxt 3 ile 31 sayfa, 4 layout, 17 atom, 13 molekül ve 18 organizma oluşturuldu. Beş Pinia store uygulama durumunu yönetiyor.


Express yerel JSON dosyalarından 217 ürün, 12 kategori ve 8 marka sağlıyor. Katalog SSR, bilgi sayfaları SSG, kullanıcıya özel alanlar CSR ile çalışıyor. Kullanıcı verileri için Firebase Auth ve Firestore eklendi. Yapılandırma olmadığında proje yerel demoya geçiyor.


## Karşılaşılan sorunlar ve uygulanan düzeltmeler

V3 ile ortak menü yerine kategoriye göre açılan dokuz menü ve 116 alt bağlantı oluşturuldu. Erkek ürünleri, favoriler ve dört aşamalı kişiselleştirme yenilendi. Farklı renklerdeki ürünlerin aynı sepet satırına eklenmesini önlemek için kimlik ve ölçüye materyal kontrolü eklendi.


V2 emülatör testinde sayfa yenilendiğinde oturumun yerel demo verisiyle değiştirilmesi sorunu görüldü. İki veri kaynağının başlatılması ayrıldı ve tekrar giriş testi yapıldı. Görsel yükünün azaltılması ve statik dosyaların sıkıştırılması sonrasında yerel mobil Lighthouse performans puanı 70’ten 82’ye yükseldi. Bu puan çalışma ortamına göre değişebilir.


## Ajan katkısı ve doğrulama

Codex kaynak kodunu, örnek kataloğu, belgeleri ve otomatik testleri hazırladı. Görsel üretim aracı kampanya ve ürün fotoğraflarını oluşturdu. İlk çıktılarda eksik statik yollar ve oturum hatası vardı. Derleme, TypeScript denetimi ve tarayıcı testleriyle bu sorunlar bulundu ve düzeltildi.


19 API testi ve 454 yerel rota kontrolü geçti. Chromium ile satın alma, hatalı girişler, varyantlar, mobil menü ve dört ekran genişliği kontrol edildi. Önceki sürümde Firebase emülatörü iki hesapla sınandı.


## Sınırlar

Canlı Firebase projesinin bağlantısı, öğrenciye ait depo erişimi ve özel hesap ekranlarının birebir benzerliği doğrulanmadı. Bazı görseller farklı kayıtlarda tekrar kullanılıyor. Sipariş ve kargo simülasyondur. Gerçek ödeme alınmaz.

