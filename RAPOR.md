# CHIC Atelier — Kısa proje raporu

## Hedef

So CHIC örneği üzerinden bir takı mağazasında aramadan satın alma sonrasına kadar kullanıcı yolculuğunu modelledik. Özgün marka ve yapay zekâyla üretilen görseller kullanıldı. Express, herkese açık kataloğu yerel JSON dosyalarından sunuyor. Pinia sepeti, favorileri, oturumu, arayüzü ve katalog menüsünü yönetiyor.

## Karşılaşılan güçlükler

Ürünün farklı ölçülerini aynı sepette saklamak için satırlar ürün kimliği ve ölçüyle eşleştirildi. Sipariş sırasında kayıtların bir kopyası alınarak ilerideki adres değişikliklerinin geçmiş siparişi değiştirmesi önlendi. Statik bilgi sayfalarının bir kısmı ilk derlemede ön yükleme hatası verdi. İçerik anahtarlarından tam rota listesi üretilerek eksik dosyalar giderildi.

## Ajan katkısı ve doğrulama

Codex uygulamayı, örnek verileri ve testleri oluşturdu. Görsel üretim aracı ürün fotoğraflarını sağladı. İlk biçimlendirme sonrası şablon derlemesi sorun çıkardı. Derleyici çıktısı ve tarayıcı konsolu birlikte incelendi. Yerel soket engeli nedeniyle üretim sunucusuyla başlatma komutu eklendi.

14 API testi ve 312 yerel sayfa isteği kontrol edildi. Tarayıcıda arama, filtreleme, sayfalama, hızlı önizleme, kayıt, adres, yorum, favori ve örnek sipariş denendi. Video gerçek test ekranlarından oluşturuldu.

## Kalan çalışmalar

Firebase eklentisi ve erişim kuralları hazırlandı. Canlı proje yapılandırması ve kullanıcılar arası erişim testi gerekiyor. Referansın kapalı hesap sayfaları ve tüm dönemsel içerikleri doğrulanamadı. Ürün fotoğrafları bazı modellerde tekrar kullanılıyor. Kodun öğrenci tarafından incelenmesi ve sözlü savunma öncesi kişisel değişikliklerin belgelenmesi gerekiyor.
