import heroBackdropImg from '../assets/images/hero_japanese_backdrop_1798432061297.jpg';
import cafeInteriorImg from '../assets/images/cafe_interior_japanese_1798432064976.jpg';
import caramelMacchiatoImg from '../assets/images/drink_caramel_macchiato_1798432062791.jpg';
import sakuraLatteImg from '../assets/images/drink_sakura_latte_1798432062942.jpg';
import matchaLatteImg from '../assets/images/drink_matcha_latte_1798432062760.jpg';
import icedAmericanoImg from '../assets/images/drink_iced_americano_1798432063733.jpg';

export type DrinkCategory = 'all' | 'signature' | 'matcha' | 'espresso';

export interface DrinkItem {
  id: string;
  name: string;
  japaneseName: string;
  category: Exclude<DrinkCategory, 'all'>;
  categoryLabel: string;
  price: number;
  image: string;
  shortNote: string;
  description: string;
  origin: string;
  calories: string;
  accentColor: string;
  featuredTag?: string;
}

export interface PairingItem {
  id: string;
  name: string;
  japaneseName: string;
  category: 'Pour Over & Tea' | 'Japanese Pastry';
  price: number;
  note: string;
}

export interface CartCustomization {
  size: 'Regular' | 'Large';
  ice: 'Normal Ice' | 'Less Ice' | 'No Ice';
  sugar: 'Normal 100%' | 'Less Sweet 50%' | 'No Sugar 0%';
  extras: string[];
}

export interface CartItem {
  cartKey: string;
  id: string;
  name: string;
  japaneseName: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  customization?: CartCustomization;
}

export interface GalleryItem {
  id: string;
  title: string;
  japaneseTitle: string;
  caption: string;
  image: string;
  /** ID minuman di SIGNATURE_DRINKS jika foto ini merupakan minuman */
  drinkId?: string;
  /** Label kategori singkat untuk pop-up */
  tag?: string;
  /** Sorotan detail tambahan untuk pop-up (mis. suasana ruangan) */
  highlights?: string[];
  aspect?: string;
}

export const HERO_BACKDROP_IMAGE = heroBackdropImg;

export const CAFE_INTERIOR_IMAGE = cafeInteriorImg;

export const SIGNATURE_DRINKS: DrinkItem[] = [
  {
    id: 'caramel-macchiato',
    name: 'Caramel Macchiato',
    japaneseName: 'キャラメルマキアート',
    category: 'signature',
    categoryLabel: 'Signature',
    price: 37000,
    image: caramelMacchiatoImg,
    shortNote: 'Espresso house blend, susu dingin lembut & saus karamel bakar',
    description:
      'Lapisan espresso house blend sangrai medium-dark yang dituang perlahan di atas susu segar dingin dan disempurnakan dengan drizzle karamel buatan rumah beraroma madu.',
    origin: 'Arabica Gayo & Toraja · Roast Medium',
    calories: '210 kkal',
    accentColor: '#C57B44',
    featuredTag: 'Terlaris',
  },
  {
    id: 'iced-sakura-latte',
    name: 'Iced Sakura Latte',
    japaneseName: 'アイスさくらラテ',
    category: 'signature',
    categoryLabel: 'Signature',
    price: 38000,
    image: sakuraLatteImg,
    shortNote: 'Infusi kelopak sakura, stroberi segar & krim susu dingin',
    description:
      'Minuman musiman khas Sakura Coffee yang memadukan keharuman kelopak sakura Jepang, buah stroberi manis-asam lembut, dan cold foam beludru merah muda.',
    origin: 'Ekstrak Sakura Shizuoka · Non-Kafein',
    calories: '195 kkal',
    accentColor: '#D67B93',
    featuredTag: 'Musiman',
  },
  {
    id: 'matcha-latte',
    name: 'Uji Matcha Latte',
    japaneseName: '宇治抹茶ラテ',
    category: 'matcha',
    categoryLabel: 'Matcha',
    price: 35000,
    image: matchaLatteImg,
    shortNote: 'Matcha ceremonial Uji Kyoto yang dikocok bambu dengan susu creamy',
    description:
      'Daun teh hijau panen pertama asal Uji, Kyoto yang digiling batu hingga halus, dikocok dengan chasen bambu hingga berbuih lembut dan dituang di atas susu segar dingin.',
    origin: 'First-Harvest Uji, Kyoto · Ceremonial',
    calories: '180 kkal',
    accentColor: '#5B7F44',
    featuredTag: 'Pilihan Barista',
  },
  {
    id: 'kyoto-americano',
    name: 'Kyoto Iced Americano',
    japaneseName: '京都アイスアメリカーノ',
    category: 'espresso',
    categoryLabel: 'Espresso',
    price: 30000,
    image: icedAmericanoImg,
    shortNote: 'Ekstraksi bersih beraroma cokelat hitam, jeruk yuzu & crema emas',
    description:
      'Double shot espresso spesialti dengan profil rasa bersih dan seimbang, disajikan bersama es kristal bening untuk menghadirkan kesegaran khas kissaten Jepang.',
    origin: 'Single Origin Ethiopia & Java · Washed',
    calories: '15 kkal',
    accentColor: '#6E3B26',
  },
];

export const KISSATEN_PAIRINGS: PairingItem[] = [
  {
    id: 'hojicha-roasted-latte',
    name: 'Hojicha Roasted Latte',
    japaneseName: 'ほうじ茶ラテ',
    category: 'Pour Over & Tea',
    price: 36000,
    note: 'Teh hijau panggang Kyoto beraroma karamel kacang yang hangat dan rendah kafein',
  },
  {
    id: 'yuzu-espresso-tonic',
    name: 'Yuzu Espresso Tonic',
    japaneseName: '柚子エスプレッソトニック',
    category: 'Pour Over & Tea',
    price: 39000,
    note: 'Espresso single origin berpadu kulit jeruk yuzu Jepang dan tonic berkilau segar',
  },
  {
    id: 'kyoto-v60-pour',
    name: 'Kyoto Hand-Drip V60',
    japaneseName: 'ハンドドリップ珈琲',
    category: 'Pour Over & Tea',
    price: 34000,
    note: 'Seduh manual perlahan dengan catatan rasa bunga melati, persik, dan akhir bersih',
  },
  {
    id: 'strawberry-shortcake',
    name: 'Japanese Strawberry Shortcake',
    japaneseName: '苺のショートケーキ',
    category: 'Japanese Pastry',
    price: 42000,
    note: 'Sponge cake vanila selembut kapas, krim segar Hokkaido ringan & stroberi manis',
  },
  {
    id: 'matcha-basque-cake',
    name: 'Uji Matcha Basque Cheesecake',
    japaneseName: '抹茶バスクチーズケーキ',
    category: 'Japanese Pastry',
    price: 44000,
    note: 'Bagian tengah lumer dengan pahit-manis matcha Uji dan pinggiran panggang karamel',
  },
  {
    id: 'sakura-dorayaki',
    name: 'Warm Ogura Dorayaki',
    japaneseName: '小倉どら焼き',
    category: 'Japanese Pastry',
    price: 28000,
    note: 'Panekuk madu panggang lembut berisi pasta kacang merah Hokkaido dan mentega asin',
  },
];

export const EXTRA_OPTIONS = [
  { id: 'oat-milk', label: 'Susu Oat', price: 8000 },
  { id: 'extra-shot', label: 'Extra Espresso Shot', price: 7000 },
  { id: 'sakura-foam', label: 'Sakura Cold Foam', price: 6000 },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior',
    title: 'Ruang Kayu Hinoki & Lentera',
    japaneseTitle: '檜の空間',
    tag: 'Suasana Kedai',
    caption:
      'Interior bernuansa kissaten Kyoto dengan kayu hinoki alami, pintu shoji hangat, pencahayaan alami yang tenang, dan akustik lembut untuk bersantai maupun bekerja fokus.',
    highlights: ['Kayu Hinoki Alami', 'Sudut Tatami', 'Wi-Fi Cepat'],
    image: CAFE_INTERIOR_IMAGE,
  },
  {
    id: 'gal-sakura',
    drinkId: 'iced-sakura-latte',
    title: 'Sakura Bloom Signature',
    japaneseTitle: '桜の香り',
    tag: 'Signature · Non-Kafein',
    caption:
      'Iced Sakura Latte dengan taburan kelopak bunga sakura dan gradasi stroberi susu yang lembut.',
    image: sakuraLatteImg,
  },
  {
    id: 'gal-matcha',
    drinkId: 'matcha-latte',
    title: 'Ritual Matcha Uji',
    japaneseTitle: '宇治抹茶の儀式',
    tag: 'Ceremonial Matcha',
    caption:
      'Matcha ceremonial hijau zamrud yang dikocok segar setiap pesanan untuk rasa umami yang autentik.',
    image: matchaLatteImg,
  },
  {
    id: 'gal-caramel',
    drinkId: 'caramel-macchiato',
    title: 'Tuangan Espresso & Karamel',
    japaneseTitle: '琥珀の一杯',
    tag: 'Terlaris · Espresso',
    caption:
      'Pusaran espresso hangat yang bertemu susu dingin dan karamel buatan rumah dalam gelas kristal.',
    image: caramelMacchiatoImg,
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace('IDR', 'Rp')
    .replace(/\s+/g, ' ');
}
