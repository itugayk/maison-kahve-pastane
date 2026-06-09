export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Şehirdeki en iyi flat white burada. Çekirdekler taptaze, baristalar işini gerçekten seviyor. Sabah ritüelimin vazgeçilmezi oldu.',
    name: 'Elif Demir',
    role: 'Düzenli misafir',
    rating: 5,
  },
  {
    quote:
      'San Sebastian cheesecake için özellikle geliyorum. Dışı karamel, içi akışkan — tarifi gerçekten kusursuz. Kahvesiyle muhteşem uyum.',
    name: 'Mert Kaya',
    role: 'Tatlı tutkunu',
    rating: 5,
  },
  {
    quote:
      'Hafta sonu serpme brunch’ı bir şölen. Her şey ev yapımı, sunum çok özenli. Ahşap dokulu sıcak atmosferi de cabası.',
    name: 'Selin Aydın',
    role: 'Brunch buluşması',
    rating: 5,
  },
  {
    quote:
      'Laptopumla çalışmak için ideal; sakin köşeler, hızlı internet ve bitmeyen filtre kahve. Personel çok samimi.',
    name: 'Can Yılmaz',
    role: 'Uzaktan çalışan',
    rating: 5,
  },
];
