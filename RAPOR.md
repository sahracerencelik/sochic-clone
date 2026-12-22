# CHIC Atelier · Proje raporu

Sahra Ceren Çelik · Web Programlama · V3.1 · 22 Aralık 2026

## Amaç ve teknik yapı

So CHIC’in alışveriş akışını örnek alan bu eğitim projesinde kullanıcılar takı arayabilir, seçimlerini filtreleyebilir ve kişiselleştirdikleri ürünleri sipariş edebilir. Marka ve görseller özgün olarak üretildi. Ödeme ve kargo işlemleri simüle edildi.

Nuxt 3, Vue 3 ve TypeScript ile geliştirilen uygulamada 31 sayfa, 4 yerleşim ve 5 Pinia deposu bulunuyor. Express, yerel JSON dosyalarından 217 ürün, 12 kategori ve 8 marka sunuyor. Katalog sunucuda, bilgi sayfaları derleme sırasında, hesaba özel ekranlar tarayıcıda oluşturuluyor.

## Karşılaşılan sorunlar ve çözümler

İlk sürümde tüm kategoriler aynı menüyü açıyordu. Kategoriye özgü dokuz menü ve 116 alt bağlantı tanımlandı. V3.1’de sıralama ve filtreleme tek panelde toplandı. Kullanıcı birden fazla materyal seçtiğinde Express, filtreleri uygulamadan önce kaç ürünün listeleneceğini hesaplıyor.

İlk kayıt denemesinde profil açıldı ancak Firebase Authentication’da kullanıcı oluşmadı. Sunucu .env dosyasını okumadığı için uygulama yerel demo modunda kalmıştı. Başlatma komutlarına --env-file-if-exists=.env eklendi. Yeni hesapla yapılan denemede kullanıcı ve altı Firestore koleksiyonu konsolda görüldü.

## Yapay zekânın katkısı ve sınırlamaları

Codex bileşenleri, örnek kataloğu, API uçlarını ve otomatik testleri hazırladı. İlk çıktıda erkek ürünleriyle görseller uyuşmadı ve kişiselleştirme ekranı yalnızca charm seçimi sundu. Öğrencinin referans siteyle karşılaştırması üzerine erkek kataloğu yenilendi. Tasarım akışına model, isim, sembol ve ölçü seçenekleri eklendi.

Öğrenci Firebase projesini yapılandırdı, kayıt sorununu terminal çıktılarıyla takip etti, düzeltmeyi uyguladı ve iki hesapla test yaptı. Kaynak kodunu Git geçmişini koruyarak özel GitHub deposuna yükledi.

## Testler ve değerlendirme

Yerel ortamda 21 API testi ve 454 adres kontrolü geçti. Adres kontrolü, sayfaların yanıt verdiğini ölçtü. Chromium testleri arama, çoklu filtreleme, ürün seçenekleri, sepet ve sipariş adımlarını ayrıca sınadı.

Canlı Firebase projesinde favoriler ve sepet yeniden girişten sonra korundu. Adres, yorum ve sipariş kaydı denendi. İkinci hesapta ilk hesabın verileri arayüzde görünmedi. Firestore kurallarının başka bir kullanıcının doğrudan erişim isteğini reddettiği ayrıca doğrulanmalıdır.
