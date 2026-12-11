# DUCA UK web sitesi

www.duca-pumps.co.uk için hazırlanan DUCA İngiltere sitesi. Next.js ile yazıldı. Derlenince yalnız **düz dosyalar** çıkar: HTML, CSS, JS, görseller ve PDF'ler.

Sunucuda Node.js, PHP ya da veritabanı gerekmez. Apache, Nginx, IIS veya cPanel, hangisi varsa olur.

- **Önizleme:** https://duca-uk.vercel.app. Yalnız gösterim için; Google'a kapalı, canlı sitede gerekmez.
- **Sipariş:** sitede sepet yok. "Order via Secon" düğmesi Secon'un portalına gider. Satıcı Secon Solar Ltd.

## 1. Derleme

Bilgisayarda **Node.js 20.9 veya üstü** olmalı. Bu adım sunucuda değil, derleyen bilgisayarda yapılır.

```bash
npm ci
SITE_LIVE=1 npm run build
```

Windows PowerShell'de:

```powershell
npm ci
$env:SITE_LIVE="1"; npm run build
```

Çıktı `out/` klasörüne yazılır, yaklaşık 33 MB.

**`SITE_LIVE=1` yalnız gerçek alan adı için kullanılır.** Bu ayar olmadan derlenen site, Google'a "beni dizine ekleme" der: `robots.txt` her şeyi engeller ve her sayfada `noindex` olur. Deneme sunucularında bu ayarı koymayın.

## 2. Sunucuya yükleme

`out/` klasörünün **içindekileri** sitenin kök klasörüne kopyalayın (`public_html`, `/var/www/duca-uk`, `wwwroot` gibi). Klasörün kendisini değil, içini kopyalayın.

Gizli dosyalar da kopyalanmalı. `out/.htaccess` Apache içindir.

Her sayfa `klasör/index.html` biçimindedir; örneğin `/about/` adresi `about/index.html` dosyasıdır. Bu yüzden ek bir yönlendirme kuralı gerekmez.

### Apache veya cPanel

Ek iş yok. `out/.htaccess` zaten şunları yapar:
- 404 sayfası
- HTTPS'e ve www'ya yönlendirme
- eski Shopify adreslerinin yönlendirmesi
- önbellek ve sıkıştırma

`mod_rewrite` ve `mod_headers` açık olmalı; cPanel'de genelde açıktır.

**Dikkat:** sunucu bir yük dengeleyici ya da Cloudflare arkasındaysa ve HTTPS orada bitiyorsa, `.htaccess`'teki HTTPS kuralı sonsuz yönlendirme yapabilir. O durumda o iki satırı silin ve yönlendirmeyi proxy'de yapın.

### Nginx

`deploy/nginx.conf` örneğini kullanın. Sertifika yollarını ve `root` klasörünü kendinize göre değiştirin.

### Windows Server (IIS)

`deploy/web.config` dosyasını sitenin kök klasörüne, `index.html`'in yanına kopyalayın. Yönlendirmeler için IIS **URL Rewrite** modülü kurulu olmalı.

## 3. Alan adı ve DNS (önemli)

duca-pumps.co.uk şu an Secon'un **Shopify** mağazasına gidiyor. Geçiş Secon ile birlikte planlanmalı.

1. Geçişten bir gün önce DNS kayıtlarının TTL değerini 300 saniyeye indirin.
2. Yalnız web kayıtlarını değiştirin:
   - `duca-pumps.co.uk` için A/AAAA kaydı
   - `www` için A ya da CNAME kaydı

   İkisi de yeni sunucuyu göstermeli.
3. **MX, SPF, DKIM ve DMARC (TXT) kayıtlarına dokunmayın.** info@, sales@ ve tech@duca-pumps.co.uk e-postaları bu kayıtlarla çalışıyor; değişirse e-posta durur.
4. Alan adı Shopify üzerinden yönetiliyorsa, önce DNS yönetimini Secon'la birlikte Shopify'dan alan adının kayıt firmasına taşıyın.
5. Sunucuda `duca-pumps.co.uk` ve `www.duca-pumps.co.uk` için SSL sertifikası olmalı, örneğin Let's Encrypt.
6. Asıl adres `https://www.duca-pumps.co.uk`. www'suz adres buraya yönlenir.

### Eski Shopify adresleri

Google'daki eski linkler kırılmasın diye hazır ayarlar yönlendirme yapar:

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
| Bu sitede olmayan eski `/products/...` ürün sayfaları | `/products/` |
| `/cart`, `/account`, `/search` | ana sayfa |

## 4. Yayından sonra kontrol

- [ ] `https://www.duca-pumps.co.uk/robots.txt` içinde `Allow: /` ve sitemap satırı var mı? Varsa `SITE_LIVE=1` ile derlenmiştir.
- [ ] `http://duca-pumps.co.uk` adresi `https://www.duca-pumps.co.uk/` adresine yönleniyor mu?
- [ ] Olmayan bir adres DUCA'nın 404 sayfasını gösteriyor mu?
- [ ] `/pages/contact` adresi `/contact/` sayfasına gidiyor mu?
- [ ] Google Search Console'a alan adını ekleyip `https://www.duca-pumps.co.uk/sitemap.xml` gönderin.
- [ ] info@duca-pumps.co.uk adresine deneme e-postası gönderin; e-posta hâlâ geliyor mu?

## 5. İçerik güncelleme

Her değişiklikten sonra yeniden derleyin (`SITE_LIVE=1 npm run build`) ve `out/` klasörünü tekrar yükleyin.

| Ne | Nerede |
|---|---|
| Ürünler, aileler, teknik değerler | `src/content/products.ts` |
| İletişim bilgileri, Secon linki, site adresi | `src/content/site.ts` |
| Yasal metinler | `src/content/legal.ts` ve `src/app/*/page.tsx` |
| Ürün görselleri | `public/products/<ürün>/1.webp`, `2.webp`... |
| Veri sayfaları (PDF) | `public/docs/` |

Yeni ürün görseli arka planı şeffaf PNG ya da WebP olmalı. Görseli `public/products/<ürün>/1.png` olarak koyun ve diğerleriyle aynı boyuta getirin:

```bash
node scripts/normalize-images.mjs public/products/<ürün>/1.png
```

Betik boş kenarları kırpar, ürünü diğerleriyle aynı oranda ortalar ve yanına `1.webp` yazar. Sonra PNG'yi silin.

Yerelde çalıştırmak için:

```bash
npm run dev
```

## Teknik özet

- Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript.
- `next.config.ts` içinde `output: "export"` ve `trailingSlash: true` var. Görsel optimizasyonu kapalı, çünkü görseller önceden küçültülmüş WebP.
- Sunucu tarafında çalışan kod yok: form, API ve çerez yok. Fabrika videosu YouTube'un çerezsiz modunda.
