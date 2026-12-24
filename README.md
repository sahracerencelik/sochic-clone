# CHIC Atelier · V3.1

**Web Programlama dönem projesi · Sahra Ceren Çelik**

CHIC Atelier, [So CHIC](https://www.sochic.com/) örnek alınarak geliştirilen bir takı mağazasıdır. Bu site, aynı alışveriş akışında çoklu filtreleme, ölçü ve kaplama seçimi, kişiselleştirme ve sipariş takibini incelemek için seçildi. Proje eğitim amaçlıdır. Ürünler, fiyatlar ve mağazalar örnektir. Ödeme ve kargo simüle edilir.

[Proje raporu](RAPOR.pdf) · [Test sonuçları](TEST-SONUCLARI.md) · [Ajan kullanım günlüğü](AI-LOG.md) · [Geliştirme kuralları](AGENTS.md)

## Hızlı kurulum

**Node.js 22.12+ veya 24 LTS ve npm** gerekir. Yerel demo Firebase hesabı gerektirmez. Depoyu klonladıktan veya ZIP dosyasını ayıkladıktan sonra `package.json` bulunan klasörde terminal açın.

```sh
npm ci
npm start
```

İlk kurulum için internet gerekir. `npm start` Express API'yi başlatır, Nuxt uygulamasını derler ve sunucuyu açar. Terminalde `Listening on` göründüğünde [mağazaya](http://localhost:3000) gidin. [Katalog](http://127.0.0.1:3001/products) ayrı olarak 3001 portunda çalışır. İki port da boş olmalıdır. Durdurmak için Ctrl+C kullanın.

## Mağazayı deneme

1. [Kolye](http://localhost:3000/kategori/kolye) sayfasında **Sırala / Filtrele** panelini açın. Fiyata göre artan sıralamayı seçin. Materyal altında iki değer işaretleyin. **Sonuçları Gör** düğmesindeki sayıyı listeyle karşılaştırın. Aynı başlıktaki seçeneklerden birine uyan ürünler gösterilir. Farklı başlıklardaki koşulların tamamı uygulanır.
2. Bir ürünü favorilere ekleyin. Ürün ayrıntısında kaplama ve ölçü seçip sepete ekleyin. Aynı ürünü başka bir ölçüyle eklediğinizde ayrı bir satır oluşur.
3. [Do It Yourself](http://localhost:3000/tasarla) ekranında ürün grubu, model, yazı, sembol ve adet seçin. İki farklı isimle oluşturulan tasarımların sepette ayrı kaldığını kontrol edin.
4. Sepette **Alışverişi Tamamla** seçeneğini kullanın. Yerel modda **Demo hesabıyla devam et** düğmesi hazır adres ve örnek sipariş içeren hesabı açar. Firebase modunda kendi test hesabınızı oluşturun.
5. Adres ve kargo seçin. Ödeme ekranında **4242** test kodunu girip sözleşmeyi onaylayın. Sipariş sonrasında sepet boşalır. **Siparişlerim** üzerinden sipariş ayrıntılarını görüntüleyebilirsiniz.

Yalnızca kurgusal bilgiler ve bu denemeye özel bir parola kullanın. Gerçek kart bilgisi gerekmez.

## Firebase ve veri saklama

| Mod | Davranış |
| --- | --- |
| Yerel demo | Firebase yapılandırması olmayan temiz kurulumda kullanıcı verileri tarayıcıda saklanır. Parola yenileme simüle edilir. |
| Firebase | Authentication e-posta ve parola ile kullanıcı girişi sağlar. Oturum sahibinin verileri Cloud Firestore'a yazılır. Misafir sepeti ve favoriler girişte hesaba aktarılır. |
| Emülatör | Auth ve Firestore testleri yerel `demo-chic` projesinde çalışır. Bulut projesi gerekmez. |

### Kendi Firebase projenizle çalıştırma

1. Firebase projesine bir web uygulaması ekleyin. Authentication için Email/Password yöntemini etkinleştirin. Firestore'da varsayılan veritabanını oluşturun.
2. Yalnızca bu uygulamaya ayrılmış veritabanına [firestore.rules](firestore.rules) kurallarını uygulayın. Kurallar altı koleksiyonda giriş yapan kullanıcının UID değeriyle belge kimliğinin eşleşmesini gerektirir.
3. [Örnek ayarları](.env.example) proje kökünde `.env` adıyla kopyalayın. Kendi web uygulamanızın değerlerini aşağıdaki tabloya göre girin.

| Ortam değişkeni | Değer |
| --- | --- |
| `NUXT_PUBLIC_API_BASE` | `http://127.0.0.1:3001` |
| `NUXT_PUBLIC_FIREBASE_KEY` | `apiKey` |
| `NUXT_PUBLIC_FIREBASE_PROJECT` | `projectId` |
| `NUXT_PUBLIC_FIREBASE_APP` | `appId` |

4. `npm start` ile yeniden başlatın. V3.1'de sunucu `--env-file-if-exists=.env` seçeneğini kullanır. Firebase modunda yerel demo hesabı otomatik olarak buluta taşınmaz.
5. Yeni bir test hesabıyla kayıt olun. Authentication'daki UID ile Firestore'daki belge kimliklerini karşılaştırın. Çıkış yapıp tekrar girerek kayıtları kontrol edin.

`.env` dosyasını depoya eklemeyin. `NUXT_PUBLIC_` alanları tarayıcıya iletilir. Bu alanlara servis hesabı veya özel anahtar koymayın.

**Veri modeli** · Profil adı `users`, sepet `carts`, favoriler `favorites`, adresler `addresses`, siparişler `orders` ve yorumlar `reviews` altında tutulur. Her koleksiyonda kullanıcı başına bir belge bulunur. Belge yolu örneği `favorites/{uid}`, kayıt alanı `value` şeklindedir.

## Mimari ve klasörler

Nuxt 3, Vue 3 Composition API ve strict TypeScript kullanılır. Pinia uygulama durumunu, Express katalog sorgularını, Firebase ise oturum ve kullanıcı verilerini yönetir.

| Konum | Sorumluluk |
| --- | --- |
| `pages/`, `layouts/` | 31 sayfa dosyası ve 4 yerleşim — default, auth, account, checkout |
| `components/` | Atomic Design düzeninde 17 atom, 14 molekül, 18 organizma. Örnek bileşim sırası AtPrice → ProductPrice → ProductTile → ProductGrid |
| `stores/` | auth, cart, favorites, catalog ve ui adlı 5 Pinia deposu |
| `composables/` | API, başlık, oturum, arama gecikmesi, bildirim, satın alma ve ödeme için 7 ortak işlev |
| `middleware/` | Oturum, misafir ve dolu sepet kontrolleri |
| `plugins/firebase.client.ts` | Yerel demo, emülatör ve Firebase bağlantısı |
| `server-api/` | Express sunucusu ve yerel JSON kataloğu |
| `types/`, `utils/` | TypeScript sözleşmeleri, menüler, bilgi içerikleri ve biçimlendirme |
| `assets/`, `public/img/` | Stil dosyaları ve özgün görsel seti |
| `tests/` | API, rota, tarayıcı ve emülatör testleri |

### Sayfalar ve render tercihleri

| Mod | Rotalar | Seçim gerekçesi |
| --- | --- | --- |
| SSR | `/`, `/arama`, `/kategori/:slug`, `/marka/:slug`, `/kampanya/:slug`, `/koleksiyon/:slug`, `/urun/:id` | Güncel katalog verisi ilk HTML yanıtına eklenir. |
| SSR | `/magazalar`, `/magazalar/:id`, `/blog/:id`, `/tasarla` | Dinamik içerik doğrudan bağlantıyla açılabilir. |
| SSG | `/blog`, `/sss`, `/iletisim`, `/olcu`, `/sayfa/:slug` | Seyrek değişen içerik derleme sırasında hazırlanır. |
| CSR | `/sepet`, `/favoriler`, `/giris`, `/kayit`, `/sifremi-unuttum` | Tarayıcı ve oturum durumuna bağlıdır. Favoriler için `/account/wishlist` aynı ekranı açar. |
| CSR | `/hesap`, `/hesap/sifre`, `/hesap/adresler`, `/hesap/siparisler`, `/hesap/siparisler/:id`, `/hesap/yorumlar` | Oturum sahibine özel kayıtlar gösterilir. |
| CSR | `/odeme/adres`, `/odeme/kargo`, `/odeme/odeme`, `/odeme/onay` | Kullanıcının sepeti ve önceki adım seçimleri gerekir. |

**Bilgi sayfaları** · `/sayfa/` altında [içerik tanımlarındaki](utils/content.ts) şu adresler bulunur.

- Kurumsal ve hizmetler — `hakkimizda`, `bayilik`, `kurumsal`, `banka`, `kart`, `kariyer`, `destek`, `bakim`, `hediye`
- Sipariş ve üyelik — `kargo`, `iptal`, `iade`, `kosullar`, `uyelik`, `satis`
- Gizlilik ve izinler — `kvkk`, `iys`, `gizlilik`, `izin`, `musteri`, `kamera`, `basvuru`, `cerez`

Mobil menü, arama, hızlı bakış, mini sepet, giriş, adres ve çerez pencerelerini OverlayHost yönetir. FilterPanel geniş ekranlarda yandan, mobilde alttan açılır. `error.vue` 404 ve genel hata ekranlarını sağlar.

### Express API

Katalog 217 ürün, 12 kategori, 8 marka ve 6 örnek mağaza içerir. Aşağıdaki 15 uç GET isteklerini yanıtlar.

- Listeleme — `/products`, `/search`, `/suggestions`, `/facets`
- Ürün ve tasarım — `/products/:id`, `/products/:id/similar`, `/studio`
- Gezinme — `/menu`, `/categories`, `/brands`, `/campaigns`, `/banners`, `/collections`
- Mağazalar — `/shops`, `/shops/:id`

[Örnek sorgu](http://127.0.0.1:3001/search?q=kolye&sort=asc&page=1&limit=12) kolye sonuçlarını indirimli fiyatlarına göre artan sırada listeler. İlk sayfada en fazla 12 kayıt döner.

## Test ve geliştirme

| Komut | Kullanım |
| --- | --- |
| `npm run dev` | Express ve Nuxt geliştirme sunucularını açar. |
| `npm run check` | TypeScript denetimi yapar. |
| `npm run api` | Yalnızca katalog API'sini başlatır. |
| `npm run generate` | API açıkken statik çıktı üretir. |
| `npm run build` | API açıkken üretim sürümünü derler. |
| `npm run preview` | Önceden derlenmiş üretim sürümünü ve API'yi çalıştırır. |
| `npm test` | API açıkken 21 testi çalıştırır. |

Yerel tarayıcı testleri için Firebase ayarları bulunmayan temiz bir kopyada `npm start` çalıştırın. İkinci terminalde Python 3 ile aşağıdaki komutları kullanın.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/routes.py
python tests/browser.py
python tests/variants.py
python tests/filters.py
python tests/studio.py
```

**Emülatör testi** · Java 21 ve Node.js 24 ile denendi. Ayrı bir proje kopyasında diğer sunucuları durdurun. İlk terminalde `npx firebase-tools@14 emulators:start --only auth,firestore --project demo-chic` çalıştırın. İkinci PowerShell terminalinde aşağıdaki komutları kullanın.

```powershell
$env:NUXT_PUBLIC_FIREBASE_PROJECT = "demo-chic"
$env:NUXT_PUBLIC_FIREBASE_EMULATOR = "true"
$env:NUXT_PUBLIC_FIREBASE_APP = "demo-app"
$env:NUXT_PUBLIC_FIREBASE_KEY = "demo-only"
npm start
```

Üçüncü PowerShell terminalinde aynı dört ortam değişkenini tanımlayın ve `python tests/firebase_demo.py` çalıştırın. Bu test yalnızca emülatör içindir. Test sonrasında ilgili terminalleri kapatın.

### Doğrulama durumu ve sınırlar

- Yerel testlerde 21 API testi ve 454 adres kontrolü geçti. Adres taraması HTTP yanıtlarını ölçer. Tarayıcı testleri kullanıcı etkileşimlerini ayrı olarak sınar.
- Öğrenci kendi Firebase projesinde hesap oluşturmayı, altı koleksiyona kaydı, sepet ve favorilerin yeniden girişte korunmasını, adres, sipariş ve yorum işlemlerini doğruladı. İkinci hesapta ilk kullanıcının kayıtları arayüzde görünmedi.
- Firestore kurallarının başka bir kullanıcının doğrudan okuma isteğini reddettiği henüz ayrıca doğrulanmadı. Ödeme ve sipariş tutarları eğitim amaçlıdır. Gerçek ticari işlem yapılmaz.
- Bazı görseller tekrar kullanılmaktadır. Kişiselleştirme ön izlemesi temsilidir. Referansın dönemsel bağlantıları ve özel hesap sayfalarının birebir eşliği doğrulanmadı. Bülten ve iletişim formları gerçek e-posta göndermez.

## Geliştirme süreci ve teslim

## Yapay Zekâ Kullanımı

Projenin geliştirilmesi sürecinde kaynak kodu oluşturma, test ve dokümantasyon çalışmalarında OpenAI Codex'ten yararlanılmıştır.

Referans web sitesinin incelenmesi, arayüz karşılaştırmaları, eksikliklerin tespit edilmesi, Firebase kurulumu ve yapılandırılması, canlı ortam testleri, sunucu başlangıç hatasının giderilmesi ve projenin GitHub'a aktarılması tarafımdan gerçekleştirilmiştir.

## Proje Dokümanları

- [Proje Raporu (PDF)](RAPOR.pdf)
- [Proje Raporu (Markdown)](RAPOR.md)
- [Proje Planı](PLAN.md)
- [Yapay Zekâ Kullanım Günlüğü](AI-LOG.md)
- [Test Sonuçları](TEST-SONUCLARI.md)
