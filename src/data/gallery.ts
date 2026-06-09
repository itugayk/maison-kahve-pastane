export interface GalleryShot {
  src: string;
  caption: string;
  /** Yatay şeritte geniş mi dursun */
  wide?: boolean;
}

export const gallery: GalleryShot[] = [
  { src: '/gallery/atmosfer-1.svg', caption: 'Ahşap tezgâh & espresso barı', wide: true },
  { src: '/gallery/urun-cheesecake.svg', caption: 'Günün cheesecake’i' },
  { src: '/gallery/atmosfer-2.svg', caption: 'Pencere kenarı sohbet köşesi' },
  { src: '/gallery/urun-latte.svg', caption: 'Süt sanatı, her fincanda' },
  { src: '/gallery/atmosfer-3.svg', caption: 'Taze fırın vitrini', wide: true },
  { src: '/gallery/urun-brunch.svg', caption: 'Hafta sonu serpme brunch' },
  { src: '/gallery/atmosfer-4.svg', caption: 'Yeşillikler arasında bahçe katı' },
  { src: '/gallery/urun-pasta.svg', caption: 'Dilim pastalar vitrini' },
];

/** Instagram feed taklidi için kareler */
export const instagramFeed = [
  { src: '/gallery/urun-latte.svg', likes: 412, caption: 'Sabahın ilk flat white’ı ☕' },
  { src: '/gallery/urun-cheesecake.svg', likes: 728, caption: 'Bask usulü, her gün taze 🍰' },
  { src: '/gallery/atmosfer-1.svg', likes: 356, caption: 'Tezgâh başı keyfi' },
  { src: '/gallery/urun-brunch.svg', likes: 894, caption: 'Hafta sonu = brunch zamanı 🥑' },
  { src: '/gallery/urun-pasta.svg', likes: 521, caption: 'Belçika çikolatalı dilim' },
  { src: '/gallery/atmosfer-3.svg', likes: 467, caption: 'Fırından sıcacık 🥐' },
];
