# DUCA UK web sitesi

DUCA'nın İngiltere sitesi. Next.js 16 ile yazıldı ve Docker imajı olarak Coolify'da yayınlanıyor.

- **Canlı site:** https://ducapump.co.uk. www ve http adresleri buraya yönlenir.
- **Önizleme:** https://duca-uk.vercel.app. Yalnız gösterim için; Google'a kapalı.

> **Dikkat:** `main` branch'ine yapılan her push birkaç dakika içinde doğrudan **canlı** siteye çıkar. Test edilmemiş kodu `main`'e göndermeyin; değişikliği önce yerelde (`npm run build`) deneyin.
- **Sipariş:** sitede sepet yok. "Order via Secon" düğmesi Secon'un portalına gider. Satıcı Secon Solar Ltd.

## Yayın (Coolify)

| | |
|---|---|
| Depo | `git@github.com:emirkaraoglu/duca-uk.git` |
| Branch | `main`. Her push otomatik yayına çıkar. |
| Teknoloji | Node.js 24 (`node:24-alpine`), Next.js 16.4.6, React 19.3, npm (`package-lock.json`) |
| Uygulama dizini | Depo kökü, monorepo değil |
| Build | Kökteki `Dockerfile` (çok aşamalı, `output: "standalone"`) |
| Port | `3000`. Uygulama `0.0.0.0` üzerinde dinler. |
| Kullanıcı | Root değil: imajdaki `node` kullanıcısı (uid 1000) |
| Sağlık kontrolü | Dockerfile'da `HEALTHCHECK` tanımlı: ana sayfa (`/`) 200 dönerse başarılı. Ana sayfa yönlendirme yapmaz. |
| Veritabanı | Yok |
| Kalıcı klasör | Yok. Site dosya yüklemez, oturum ve çerez tutmaz. |
| Taşınacak veri | Yok |
| İmaj boyutu | Tahminen 250 MB (Node 24 Alpine + 46 MB sunucu + 22 MB görsel) |

### Ortam değişkenleri

Değişkenlerin ikisi de **build sırasında** gerekir; Coolify'da "Build Variable" olarak işaretlenmeli. Sayfalar build sırasında hazırlandığı için bu değerleri yalnız çalışma anında vermek işe yaramaz.

Canlıda kullanılan değerler: `SITE_URL=https://ducapump.co.uk`, `SITE_LIVE=1`. Bu ikisinden biri değişecekse IT'ye haber verin; build değişkeni oldukları için sunucuda yeniden build gerekir.

| Ad | Ne işe yarar | Değer |
|---|---|---|
| `SITE_URL` | Sitenin herkese açık adresi. Sonunda `/` olmaz. Canonical linkler, `sitemap.xml`, `robots.txt` ve ürün şemasındaki adresler bundan üretilir. | Gerçek adres, örneğin `https://www.duca-pumps.co.uk` |
| `SITE_LIVE` | `1` olursa Google siteyi dizine ekleyebilir. Başka her değerde `robots.txt` her şeyi engeller ve sayfalar `noindex` olur. | Canlı sitede `1`, deneme kurulumlarında boş |

Gizli değer yok. `.env` dosyaları `.dockerignore` ile imajın dışında tutulur.

### Alan adı ve yönlendirmeler

- HTTPS ve www/www'suz yönlendirmesi Coolify'ın proxy'sinde yapılmalı. Uygulama bunu kendisi yapmaz.
- **Asıl adres `SITE_URL` ile aynı olmalı.** Diğer adres (www'lu ya da www'suz) asıl adrese 301 ile yönlenmeli.
- Alan adının e-posta kayıtlarına (MX, SPF, DKIM, DMARC) dokunulmamalı. info@, sales@ ve tech@ adresleri bunlarla çalışıyor.
- Eski Shopify sitesinin adresleri uygulamanın içinde yeni sayfalara yönlenir (`next.config.ts` → `redirects`):

| Eski adres | Yeni adres |
|---|---|
| `/pages/about-us` | `/about/` |
| `/pages/contact` | `/contact/` |
| `/pages/warranty` | `/warranty/` |
| `/pages/delivery-returns` | `/delivery-returns/` |
| `/pages/terms-conditions` | `/terms/` |
| `/pages/privacy-policy` | `/privacy/` |
| `/pages/cookies-policy` | `/privacy/` |
| `/pages/modern-slavery-policy` | `/modern-slavery/` |
| `/collections/...` | `/products/` |
| Eski `/products/<ürün>` sayfaları | `/products/` |
| `/cart`, `/account`, `/search` | `/` |

### Yayından sonra kontrol

- [ ] `<SITE_URL>/robots.txt` içinde `Allow: /` ve sitemap satırı var mı?
- [ ] Sayfa kaynağındaki `<link rel="canonical">` doğru alan adını gösteriyor mu?
- [ ] `http://` ve www'suz adresler asıl adrese yönleniyor mu?
- [ ] `/pages/contact` adresi `/contact/` sayfasına gidiyor mu?
- [ ] Google Search Console'a `<SITE_URL>/sitemap.xml` gönderildi mi?
- [ ] Alan adındaki e-postalar hâlâ geliyor mu?

## Yerelde çalıştırma

Node.js 20.9 veya üstü gerekir.

```bash
npm ci
npm run dev
```

Docker ile denemek için:

```bash
docker build --build-arg SITE_URL=http://localhost:3000 -t duca-uk .
docker run --rm -p 3000:3000 duca-uk
```

## İçerik güncelleme

Değişikliği yapıp `main` branch'ine push etmek yeter; yayın kendiliğinden olur. Her push sunucuda yeni bir build başlattığı için küçük değişiklikleri birleştirip tek seferde gönderin.

| Ne | Nerede |
|---|---|
| Ürünler, aileler, teknik değerler | `src/content/products.ts` |
| İletişim bilgileri, Secon linki | `src/content/site.ts` |
| Yasal metinler | `src/content/legal.ts` ve `src/app/*/page.tsx` |
| Ürün görselleri | `public/products/<ürün>/1.webp`, `2.webp`... |
| Veri sayfaları (PDF) | `public/docs/` |

Yeni ürün görseli arka planı şeffaf PNG ya da WebP olmalı. Görseli `public/products/<ürün>/1.png` olarak koyun ve diğerleriyle aynı boyuta getirin:

```bash
node scripts/normalize-images.mjs public/products/<ürün>/1.png
```

Betik boş kenarları kırpar, ürünü diğerleriyle aynı oranda ortalar ve yanına `1.webp` yazar. Sonra PNG'yi silin.
