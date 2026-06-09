# Maison Kahve & Pastane — Demo Site

Sıcak, butik hisli bir **kahve & pastane** demo sitesi. Menü vitrini odaklı, davetkâr bir
portfolyo showcase.

**Canlı demo:** https://kafe.demo.dijifa.com

## Teknolojiler

- **[Astro 5](https://astro.build)** — statik site üretimi
- **[Tailwind CSS 4](https://tailwindcss.com)** — `@tailwindcss/vite` ile
- **[GSAP 3](https://gsap.com)** — scroll reveal, clip-path görsel açılışı, parallax, sayaçlar
- **[Lenis](https://lenis.darkroom.engineering/)** — yumuşak (smooth) kaydırma
- **@astrojs/sitemap** — otomatik sitemap

## Sayfalar

| Yol | Sayfa |
| --- | --- |
| `/` | Ana Sayfa (hero, menü vitrini, favoriler şeridi, hikâye, atmosfer, yorumlar, konum, Instagram) |
| `/menu` | Tam kategorili menü — günün önerisi, diyet/alerjen işaretleri, kategori sekmeleri |
| `/hakkimizda` | Marka hikâyesi, değerler, zaman çizelgesi, ekip |
| `/galeri` | Yatay kaydırmalı şerit + mozaik albüm + Instagram feed |
| `/etkinlikler` | Atölye/etkinlik takvimi + masa & etkinlik rezervasyon formu |
| `/iletisim` | İletişim kanalları, mesaj formu, harita, çalışma saatleri |

## Öne çıkan özellikler

- 🎨 Palet: sıcak kahve `#6f4e37` + krem `#f3ece2` + hardal/karamel `#d4a017`
- ✒️ Tipografi: Fraunces (sıcak serif başlık) + Inter (gövde)
- 🍰 **Kategori sekmeli menü** (Kahveler / Tatlılar / Pastalar / Brunch) — yumuşak GSAP geçişleri
- 🌱 Vejetaryen / vegan / glutensiz **diyet rozetleri** + alerjen bilgileri + "günün önerisi"
- 📅 **Rezervasyon formu** — statik istemci doğrulamalı (masa, brunch, kutlama, atölye, grup)
- 🖼️ **Yatay sürükle-kaydır galeri** + Instagram feed taklidi
- ✨ Lenis smooth scroll · scroll reveal · clip-path görsel açılışı · parallax · animasyonlu sayaçlar
- 🔍 JSON-LD yapısal veri: `CafeOrCoffeeShop` + `Menu` (`MenuSection` / `MenuItem`)
- ♿ `prefers-reduced-motion` desteği, skip-link, klavye odak halkaları, ARIA etiketleri

> Tüm görseller demo amaçlı temsilî SVG çalışmalardır. `scripts/generate-assets.mjs` ile üretilir.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ klasörüne statik çıktı
npm run preview  # üretim çıktısını önizle
```

Görselleri yeniden üretmek için: `node scripts/generate-assets.mjs`

## Dağıtım (Coolify)

Repoda hazır bir `Dockerfile` (multi-stage: Node build → nginx serve) ve `nginx.conf`
bulunur. Coolify'da kaynak olarak bu repo + `demo/kafe` dalı seçilip Dockerfile build pack
ile deploy edilir.

> Demo amaçlıdır; içerik, fiyat ve görseller temsilîdir.
