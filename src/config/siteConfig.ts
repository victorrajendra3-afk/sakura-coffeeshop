export const SITE_CONFIG = {
  brandName: 'Sakura Coffee',
  japaneseName: 'さくらコーヒー',
  tagline: 'Japanese Coffee Experience',
  address: 'Jl. Kemang Raya No. 48, Jakarta Selatan',
  shortAddress: 'Jl. Kemang Raya No. 48, Jakarta',
  district: 'Kemang, Jakarta',
  openingHours: '08.00 – 22.00 WIB',
  deliveryFee: 12000,
  cartStorageKey: 'sakura_coffee_cart_v1',
  /**
   * Format internasional tanpa tanda '+' atau spasi (contoh: 6281234567890).
   * Bisa ditimpa lewat environment variable VITE_WHATSAPP_NUMBER di .env.local.
   */
  whatsappNumber:
    (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(
      /\D/g,
      ''
    ) || '6281234567890',
} as const;

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#tentang', label: 'Tentang' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#reservasi', label: 'Reservasi' },
] as const;

export const STORY_TABS = [
  {
    id: 'wa',
    label: 'Filosofi Wa',
    heading: 'Harmoni ketenangan dalam setiap tuangan',
    body: 'Terinspirasi dari budaya kissaten di Kyoto, Sakura Coffee dirancang sebagai jeda hangat dari hiruk-pikuk kota. Kami percaya secangkir kopi terbaik lahir dari ketelitian waktu, keseimbangan rasa, dan ruang yang memeluk ketenangan.',
    detail:
      'Sangrai batch kecil setiap Selasa & Jumat · Air filtrasi mineral seimbang',
  },
  {
    id: 'craft',
    label: 'Biji & Matcha',
    heading: 'Single-origin pilihan & matcha Uji ceremonial',
    body: 'Setiap espresso diracik dari biji Arabica Nusantara dan Ethiopia berkarakter manis bersih, sementara seluruh minuman matcha menggunakan bubuk teh hijau panen pertama asal Uji yang dikocok bambu sesaat sebelum disajikan.',
    detail: '100% Ceremonial Grade Uji · Infusi kelopak sakura Shizuoka asli',
  },
  {
    id: 'space',
    label: 'Ruang Kedai',
    heading: 'Kayu hinoki, cahaya shoji & sudut inspirasi',
    body: 'Baik untuk bekerja dengan fokus, berbincang santai bersama sahabat, maupun menikmati buku sore hari, ruang kayu hangat kami menghadirkan pencahayaan alami, akustik lembut, serta aroma kopi segar sepanjang hari.',
    detail:
      'Sudut tatami · Wi-Fi berkecepatan tinggi · Stopkontak di setiap meja',
  },
] as const;

export type StoryTabId = (typeof STORY_TABS)[number]['id'];
