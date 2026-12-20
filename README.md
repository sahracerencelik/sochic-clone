# CHIC Atelier | Web Programlama

[So CHIC](https://www.sochic.com/) örnek alındı. Takı kategorileri ölçü seçimi, çoklu filtre, hediye seçkisi ve sepet yönetimini aynı projede çalışmaya elverişli. Özgün marka, yapay zekâ ile üretilen görseller ve kurgusal veriler kullanıldı. Bu bir ders çalışmasıdır. Ticari kullanım ve herkese açık yayın için tasarlanmadı.

## Windows üzerinde açılış

1. Node.js 22.12+ veya 24 LTS ve npm kurulu olmalı. Test ortamında Node 24 kullanıldı.
2. ZIP dosyasına sağ tıklayıp Tümünü Ayıkla seçeneğini kullanın. package.json dosyasını gördüğünüz sochic klasörünü açın.
3. Dosya Gezgini adres çubuğuna cmd yazıp Enter'a basın. İlk kurulumda internet gerekir.
4. Şu iki komutu sırayla çalıştırın.

```bat
npm ci
npm start
```

Listening on satırını bekleyin. Tarayıcıda [http://localhost:3000](http://localhost:3000) açın. Komut penceresini açık tutun. Ctrl+C ile durdurun. Yeniden açarken npm start yeterli. 3000 ve 3001 portlarını başka bir uygulama kullanmamalı. Paket kilidiyle npm ci önerilir. npm install da kullanılabilir.

## Deneme

Sağ üstteki kullanıcı simgesinden **Demo hesabıyla devam et** düğmesini seçin. Yerel test hesabı demo@example.com / Demo1234. Örnek adres ve teslim edilmiş bir sipariş içerir. Demo modunda kayıt da mümkündür. Yalnız kurgusal veri girin. Gerçek parola, telefon, adres veya kart bilgisi kullanmayın.

- Kolye arayın, kategoriyi filtreleyin ve fiyatı artan sıralayın. Ürün kartında kalbe basın. Göz simgesinden hızlı önizlemeyi açın.
- Ürün detayında ölçü ve adedi değiştirin. Sepete ekleyin. Alışverişi tamamla düğmesi misafirleri girişe yönlendirir.
- Adres ve kargo seçin. Ödeme kodu 4242. Onay kutusunu işaretleyin. Sipariş detayına, ardından geçmişe geçin.
- Hazırlanan siparişi iptal edebilir ve teslim edilmiş demo siparişi için iade kaydı oluşturabilirsiniz. İşlemler simülasyondur.

## Çalıştırma ve testler

| Komut | İşlev |
| --- | --- |
| npm start | API'yi açar, Nuxt üretim çıktısını derler ve çalıştırır. |
| npm run preview | Daha önce npm run build ile oluşturulmuş sunucuyu API ile açar. |
| npm run dev | Vite ile geliştirme ve Express. Yerel soket desteği gerekir. İzole test ortamında Vite soketi EPERM verdi. npm start doğrulandı. |
| npm run check | Strict TypeScript denetimi. |
| npm test | API çalışırken ikinci terminalde 17 Node testi. |
| python tests/routes.py | npm start açıkken Python 3 ile yerel sayfa yanıtlarını tarar. Tıklama testi yapmaz. |

Bağımsız derlemelerde ilk terminalde npm run api başlatın. Diğerinde npm run generate veya npm run build çalıştırın. generate statik çıktıyı, build karma SSR/SSG/CSR sürümünü üretir. İkisini art arda deniyorsanız build son komut olsun. Dinamik katalog için Express açık kalmalı. Tam uygulamayı npm start ile kullanın.

## Klasörler

- pages/ altında 30 Vue dosyası, layouts/ altında default, account, auth ve checkout bulunur. error.vue 404 ve genel hata girişidir.
- components/atoms 16 temel parça, molecules 13 bileşim ve organisms 17 etkileşimli bölüm içerir. Örnek zincir AtPrice → ProductPrice → ProductTile → ProductGrid.
- stores/ altında auth, cart, catalog, favorites ve ui bulunur. composables/ istek, arama beklemesi, başlık, oturum, bildirim, satın alma ve ödeme mantığını paylaşır.
- middleware/ giriş, misafir ve dolu sepet kontrollerini yapar. types/ veri sözleşmelerini, utils/ gösterim ve bilgi içeriklerini tutar.
- server-api/index.mjs, data/ altındaki dosyalardan 217 ürün, 12 kategori, 8 marka ve 6 örnek mağaza okur. API tabanı http://127.0.0.1:3001.
- GET /products, /search, /suggestions, /products/:id, /products/:id/similar, /categories, /brands, /campaigns, /banners, /shops, /shops/:id, /collections, /menu, /facets. Örnek sorgu /search?q=kolye&sort=asc&page=1&limit=12.
- assets/main.css, assets/storefront.css ve public/img arayüz dosyalarıdır. Kırılımlar 720 ve 1050 px. PLAN.md, AGENTS.md, AI-LOG.md ve RAPOR.md geliştirme belgeleridir.

## Sayfalar ve render seçimi

| Mod | Rotalar | Neden |
| --- | --- | --- |
| SSR | /, /arama, /kategori/:slug, /marka/:slug, /kampanya/:slug, /koleksiyon/:slug, /urun/:id | Güncel katalog ilk HTML içinde sunulur. |
| SSR | /magazalar, /magazalar/:id, /blog/:id, /tasarla | Mağaza ve ürün içeriği URL ile açılabilir. |
| SSG | /blog, /sss, /iletisim, /olcu, /sayfa/:slug | Seyrek değişen metin ve form iskeletleri derlemede hazırlanır. |
| CSR | /sepet, /favoriler, /giris, /kayit, /sifremi-unuttum | Oturum ve cihaz verilerine bağlıdır. |
| CSR | /hesap, /hesap/adresler, /hesap/siparisler, /hesap/siparisler/:id, /hesap/yorumlar | Yalnız oturum sahibine gösterilir. |
| CSR | /odeme/adres, /odeme/kargo, /odeme/odeme, /odeme/onay | Sepet ve kullanıcı seçimine bağlı adımlardır. |

Bilgi sayfalarının tam anahtar listesi utils/content.ts dosyasındaki infos nesnesidir. Menüde tümü bağlantılıdır. Özellikle /sayfa/hakkimizda, /sayfa/gizlilik, /sayfa/iade ve /sayfa/kosullar buradadır. Mobil menü, giriş, arama, hızlı bakış, mini sepet, filtre, adres, çerez ve bildirimler OverlayHost içinde yönetilir.

## Firebase kurulumu

Varsayılan yerel demo gerçek kimlik doğrulaması sağlamaz. Veriler bu tarayıcının yerel depolamasında tutulur. Şifre yenileme yalnızca simüle edilir.

1. Kendi Firebase projenizde web uygulaması oluşturun. Authentication içinde e-posta/şifre yöntemini ve Cloud Firestore veritabanını etkinleştirin. Gerekirse localhost alanını izinli alanlara ekleyin.
2. Firestore Rules bölümüne firestore.rules içeriğini uygulayın. users, carts, favorites, addresses, orders ve reviews koleksiyonlarında belge kimliği oturum sahibinin uid değeridir.
3. .env.example dosyasını .env adıyla kopyalayın. FIREBASE_KEY, FIREBASE_PROJECT ve FIREBASE_APP ile biten üç alanı web yapılandırmanızın apiKey, projectId, appId değerleriyle doldurun. Servis hesabı anahtarı kullanmayın. .env dosyasını paylaşmayın.
4. npm start ile yeniden başlatın. Yeni test hesabı açın, bir adres kaydedin ve örnek sipariş oluşturun. Yerel demo hesabı buluta aktarılmaz. Yenileme sonrası siparişi ve ikinci kullanıcıda veri ayrımını kontrol edin.

## Bilinen sınırlar ve teslim

Gerçek Firebase projesine bağlanılmadı. Bulut erişimi ve kurallar çevrimiçi sınanmadı. Google girişi yok. Yerel parola sıfırlama, iletişim ve bülten gerçek e-posta göndermez. Ürün görselleri farklı kayıtlarda tekrar kullanılır. Galeri aynı fotoğrafın tam ve yakın görünümüdür. Mağaza, tasarım, sözleşme, üyelik ve kampanya ekranları örnek içeriklidir. Özel hesap ekranlarının ve referanstaki tüm dönemsel bağlantıların birebir eşliği doğrulanmadı. Marka sosyal ağlarına veya gerçek ödeme sayfasına yönlendirme yok.

Git geçmişi klasördedir. git log --oneline ile inceleyin. Commitler Codex tarafından oluşturulmuştur. Öğrenci katkısını kendi değişikliklerinizle ve gerçek test notlarınızla belgeleyin. Henüz uzak depo oluşturulmadı. Hoca onayı, özel depo erişimi ve kişisel savunma öğrenciye aittir. Demo videosu ayrıca teslim edilir.


## V3 ve doğrulama

Güncel sunum CHIC-Atelier-v3.mp4 dosyasıdır. Süresi 4 dakika 24 saniyedir. Test sonuçları TEST-SONUCLARI.md içinde yer alır. V3 sürümünde model, hediye, materyal rengi, ölçü ve indirim filtreleri Express tarafından uygulanır. Renk ve ölçü birlikte sepet satırını belirler.

### V3 ekranları

- Masaüstünde kategorilerin üzerine gelin. Mobilde adın yanındaki artı düğmesi alt menüyü açar. Adın kendisi kategori listesine gider. Editörün Seçimi bölümünde beş sekme bulunur.
- Erkek sayfasında 20 ürün bulunur. Deri bileklikleri alt menüden seçin. Bir ürünü kalp simgesiyle kaydedin ve üstteki kalple Favorilerim ekranına gidin.
- Do It Yourself ekranında isim girip Oluştur düğmesini kullanın veya dört adımı sırayla geçin. Klasik modelde yazı ürünün üzerinde, kalp modelinde taslak olarak altta görünür. Yazı, sembol, kaplama ve ölçü sepet satırında saklanır.
- Önceki demo kayıtlarını karıştırmamak için ilk denemede gizli pencere kullanabilirsiniz. Projede gerçek ödeme yoktur.

### İsteğe bağlı Firebase emülatörü

Kişisel Firebase hesabı gerektirmeyen emülatör modu yerel demo ve gerçek bulut bağlantısından ayrıdır. Aşağıdaki adımlar Windows cmd içindir. Önce diğer sunucuları durdurun ve temiz bir proje kopyası kullanın. Yerel .env ayarınız varsa değiştirmeyin. Java 21 ve Node 24 ile denendi.

1. Birinci terminalde `npx firebase-tools@14 emulators:start --only auth,firestore --project demo-chic` çalıştırın. İlk indirmeler internet gerektirir.
2. İkinci cmd penceresinde proje dizininde `for /f "tokens=1,* delims==" %A in (.env.emulator.example) do set "%A=%B"` çalıştırın. Sonra `npm start` komutunu girin. Bu değişkenler sadece o terminal için geçerlidir.
3. Chromium'da yeni hesap oluşturun. Otomatik deneme için üçüncü cmd penceresinde aynı for komutunu ve ardından `python tests/firebase_demo.py` çalıştırın. Python ve Playwright kurulumunu TEST-SONUCLARI.md açıklar. Test gerçek Firebase projesi üzerinde çalıştırılmamalıdır.
4. Emülatör kapatılınca örnek veriler silinebilir. Tüm pencerelerde Ctrl+C ile servisleri kapatıp yeni terminal açarak normal yapılandırmaya dönün.

## V3.1 · Listeleme

Kolye sayfasında Sırala / Filtrele düğmesi ile dört sıralamadan birini seçin. Aynı filtrede seçtiğiniz değerlerden herhangi biriyle eşleşen ürünler gösterilir. Farklı filtreler birlikte uygulanır. Sonuçları Gör ile seçimi kaydedin. Çoklu filtre testini yerel sunucu açıkken python tests/filters.py ile çalıştırabilirsiniz. V3 videosundaki eski filtre ekranının yerini bu sürümde yeni panel aldı.
