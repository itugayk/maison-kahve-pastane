/** Beslenme/diyet etiketleri — kartlarda ikon olarak gösterilir */
export type Diet = 'vejetaryen' | 'vegan' | 'glutensiz';

export interface MenuItem {
  name: string;
  desc: string;
  price: string;
  image: string;
  /** Diyet uygunluk rozetleri */
  diet?: Diet[];
  /** İçerdiği başlıca alerjenler */
  allergens?: string[];
  /** Ana sayfa vitrininde öne çıksın mı */
  featured?: boolean;
  /** "Günün önerisi" rozeti */
  signature?: boolean;
}

export interface MenuCategory {
  key: string;
  title: string;
  /** Kısa kategori açıklaması */
  tagline: string;
  icon: string;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    key: 'kahveler',
    title: 'Kahveler',
    tagline: 'Tek menşeli çekirdekler, elde demleme ve süt sanatı',
    icon: 'coffee',
    items: [
      {
        name: 'Flat White',
        desc: 'Çift shot ristretto üzerine ipeksi mikro köpük. Yoğun ve dengeli.',
        price: '₺95',
        image: '/menu/flat-white.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt'],
        featured: true,
      },
      {
        name: 'V60 Filtre Kahve',
        desc: 'Günün tek menşeli çekirdeğinden, elde demlenen aromatik filtre.',
        price: '₺85',
        image: '/menu/v60.svg',
        diet: ['vegan', 'vejetaryen'],
        signature: true,
        featured: true,
      },
      {
        name: 'Karamel Latte',
        desc: 'Espresso, buharlı süt ve ev yapımı tuzlu karamel sosu.',
        price: '₺110',
        image: '/menu/karamel-latte.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt'],
        featured: true,
      },
      {
        name: 'Cold Brew',
        desc: '18 saat soğuk demleme. Yumuşak içimli, düşük asitli, ferahlatıcı.',
        price: '₺90',
        image: '/menu/cold-brew.svg',
        diet: ['vegan', 'vejetaryen'],
      },
      {
        name: 'Cappuccino',
        desc: 'Klasik denge: espresso, sıcak süt ve bol kadifemsi köpük.',
        price: '₺90',
        image: '/menu/flat-white.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt'],
      },
      {
        name: 'Türk Kahvesi',
        desc: 'Bakır cezvede, közde pişen geleneksel kahve. Yanında lokum.',
        price: '₺70',
        image: '/menu/turk-kahvesi.svg',
        diet: ['vegan', 'vejetaryen'],
      },
      {
        name: 'Espresso',
        desc: 'Maison harmanından çift shot, yoğun krema tabakasıyla.',
        price: '₺65',
        image: '/menu/v60.svg',
        diet: ['vegan', 'vejetaryen'],
      },
      {
        name: 'Mocha',
        desc: 'Espresso, sıcak çikolata ve süt köpüğü; üzerinde kakao.',
        price: '₺105',
        image: '/menu/karamel-latte.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt'],
      },
    ],
  },
  {
    key: 'tatlilar',
    title: 'Tatlılar',
    tagline: 'Her gün yerinde hazırlanan kaşık tatlıları',
    icon: 'cake',
    items: [
      {
        name: 'San Sebastian Cheesecake',
        desc: 'Yüksek ısıda, dışı karamelize, içi akışkan Bask usulü cheesecake.',
        price: '₺130',
        image: '/menu/cheesecake.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
        featured: true,
        signature: true,
      },
      {
        name: 'Ev Yapımı Tiramisu',
        desc: 'Espressoya batırılmış kedidili, mascarpone kreması ve kakao.',
        price: '₺120',
        image: '/menu/tiramisu.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
        featured: true,
      },
      {
        name: 'Sıcak Brownie',
        desc: 'Çift çikolatalı, fındık kırıklı; yanında vanilyalı dondurma.',
        price: '₺115',
        image: '/menu/brownie.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten', 'Fındık'],
      },
      {
        name: 'Profiterol',
        desc: 'Krema dolgulu mini ekler, üzerine sıcak çikolata sosu.',
        price: '₺110',
        image: '/menu/cheesecake.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
      },
      {
        name: 'Çikolatalı Sufle',
        desc: 'Sipariş üzerine pişen, ortası akışkan sıcak çikolatalı sufle.',
        price: '₺125',
        image: '/menu/brownie.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
      },
      {
        name: 'Chia Puding (Vegan)',
        desc: 'Hindistan cevizi sütü, chia, mevsim meyveleri ve agave.',
        price: '₺95',
        image: '/menu/tiramisu.svg',
        diet: ['vegan', 'vejetaryen', 'glutensiz'],
      },
    ],
  },
  {
    key: 'pastalar',
    title: 'Pastalar',
    tagline: 'Dilim dilim, fırından sıcacık çıkan butik pastalar',
    icon: 'slice',
    items: [
      {
        name: 'Belçika Çikolatalı Pasta',
        desc: 'Üç kat ıslak kek, yoğun çikolata ganajı ve kakao toprağı.',
        price: '₺135',
        image: '/menu/cikolatali-pasta.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
        featured: true,
      },
      {
        name: 'Havuçlu Tarçınlı Kek',
        desc: 'Cevizli havuçlu kek, krem peynirli frosting ve tarçın.',
        price: '₺110',
        image: '/menu/havuclu-kek.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten', 'Fındık'],
        signature: true,
      },
      {
        name: 'Limonlu Frenk Tartı',
        desc: 'Tereyağlı tabanda, ekşi-tatlı limon kreması ve İtalyan beze.',
        price: '₺115',
        image: '/menu/limonlu-tart.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
      },
      {
        name: 'Red Velvet',
        desc: 'Kadife dokulu kırmızı kek katları arasında krem peynir kreması.',
        price: '₺125',
        image: '/menu/cikolatali-pasta.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
      },
      {
        name: 'Frambuazlı Cheesecake',
        desc: 'Soğuk cheesecake katı, taze frambuaz sosu ve bisküvi tabanı.',
        price: '₺120',
        image: '/menu/cheesecake.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
      },
      {
        name: 'Fıstıklı Rulo Pasta',
        desc: 'Antep fıstıklı sünger kek, hafif krema ile sarılmış.',
        price: '₺130',
        image: '/menu/havuclu-kek.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten', 'Fındık'],
      },
    ],
  },
  {
    key: 'brunch',
    title: 'Brunch',
    tagline: 'Hafta sonu serpme sofraları ve doyurucu tabaklar',
    icon: 'brunch',
    items: [
      {
        name: 'Maison Serpme Brunch',
        desc: 'Peynir tabağı, reçeller, zeytin, bal-kaymak, sahanda yumurta ve sıcak ekmek (2 kişilik).',
        price: '₺520',
        image: '/menu/serpme-brunch.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
        featured: true,
        signature: true,
      },
      {
        name: 'Avokadolu Ekşi Maya Ekmek',
        desc: 'Ezilmiş avokado, çeri domates, poşe yumurta ve pul biber.',
        price: '₺175',
        image: '/menu/avokado-tost.svg',
        diet: ['vejetaryen'],
        allergens: ['Yumurta', 'Gluten'],
        featured: true,
      },
      {
        name: 'Tereyağlı Menemen',
        desc: 'Köy yumurtası, domates, sivri biber; yanında bol taze ekmek.',
        price: '₺145',
        image: '/menu/menemen.svg',
        diet: ['vejetaryen', 'glutensiz'],
        allergens: ['Yumurta'],
      },
      {
        name: 'Frambuazlı Pancake',
        desc: 'Üç kat kabarık pancake, akçaağaç şurubu ve taze frambuaz.',
        price: '₺140',
        image: '/menu/pancake.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Yumurta', 'Gluten'],
      },
      {
        name: 'Granola Bowl',
        desc: 'Ev yapımı granola, yoğurt, mevsim meyveleri ve bal.',
        price: '₺120',
        image: '/menu/serpme-brunch.svg',
        diet: ['vejetaryen'],
        allergens: ['Süt', 'Fındık'],
      },
      {
        name: 'Peynirli Omlet',
        desc: 'Üç yumurtalı kabarık omlet, kaşar ve taze otlar.',
        price: '₺130',
        image: '/menu/menemen.svg',
        diet: ['vejetaryen', 'glutensiz'],
        allergens: ['Süt', 'Yumurta'],
      },
    ],
  },
];

/** Diyet rozeti meta verisi — ikon + okunabilir etiket */
export const dietMeta: Record<Diet, { label: string; icon: string }> = {
  vejetaryen: { label: 'Vejetaryen', icon: 'leaf' },
  vegan: { label: 'Vegan', icon: 'sprout' },
  glutensiz: { label: 'Glutensiz', icon: 'wheat-off' },
};

/** Ana sayfa vitrini için öne çıkan ürünler */
export const featuredItems = menu.flatMap((c) =>
  c.items.filter((i) => i.featured).map((i) => ({ ...i, category: c.title })),
);

/** Günün önerisi olarak işaretlenmiş ürünler */
export const signatureItems = menu.flatMap((c) =>
  c.items.filter((i) => i.signature).map((i) => ({ ...i, category: c.title })),
);
