export interface CafeEvent {
  title: string;
  date: string;
  time: string;
  tag: string;
  desc: string;
  icon: string;
}

export const events: CafeEvent[] = [
  {
    title: 'Kahve Tadım Atölyesi',
    date: 'Her ayın ilk Cumartesi',
    time: '11:00 – 13:00',
    tag: 'Atölye',
    desc: 'Tek menşeli çekirdekleri körü körüne tadın, demleme yöntemlerini baristalarımızla keşfedin.',
    icon: 'coffee',
  },
  {
    title: 'Pasta Yapım Workshop',
    date: 'Her ayın 3. Pazar',
    time: '14:00 – 17:00',
    tag: 'Workshop',
    desc: 'Pastry şefimiz eşliğinde San Sebastian cheesecake’i adım adım yapın, götürün.',
    icon: 'cake',
  },
  {
    title: 'Akustik Akşamlar',
    date: 'Her Perşembe',
    time: '20:00 – 22:30',
    tag: 'Canlı Müzik',
    desc: 'Bir fincan filtre kahve eşliğinde, yerel müzisyenlerden samimi akustik dinletiler.',
    icon: 'music',
  },
  {
    title: 'Brunch & Kitap Kulübü',
    date: 'Ayda bir Pazar',
    time: '10:00 – 13:00',
    tag: 'Topluluk',
    desc: 'Serpme brunch sofrasında ayın kitabını konuşuyoruz. Yeni gelenler her zaman hoş geldiniz.',
    icon: 'book',
  },
];

/** Rezervasyon formu — etkinlik/masa tipi seçenekleri */
export const reservationTypes = [
  { value: 'masa', label: 'Masa rezervasyonu' },
  { value: 'brunch', label: 'Hafta sonu brunch' },
  { value: 'ozel-gun', label: 'Doğum günü / özel kutlama' },
  { value: 'atolye', label: 'Atölye / workshop katılımı' },
  { value: 'grup', label: 'Grup / kurumsal etkinlik' },
];
