import { SITE_CONFIG } from '../config/siteConfig';
import { CartItem, formatRupiah } from '../data/menuData';
import { formatDateIndonesia } from './date';

export interface OrderReceiptData {
  code: string;
  name: string;
  mode: 'pickup' | 'delivery';
  phone?: string;
  address?: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
  serviceFee: number;
  total: number;
}

export interface ReservationConfirmationData {
  code: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  zoneName: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildOrderWhatsAppMessage(order: OrderReceiptData): string {
  const lines: string[] = [
    `Halo *${SITE_CONFIG.brandName}* 🌸`,
    'Saya ingin mengonfirmasi pesanan berikut:',
    '',
    `*Kode Pesanan:* ${order.code}`,
    `*Nama:* ${order.name}`,
    `*Metode:* ${order.mode === 'pickup' ? 'Ambil di Kedai' : 'Antar ke Alamat'}`,
  ];

  if (order.mode === 'delivery') {
    if (order.phone) lines.push(`*No. WhatsApp:* ${order.phone}`);
    if (order.address) lines.push(`*Alamat Pengantaran:* ${order.address}`);
  }

  lines.push('', '*Rincian Pesanan:*');

  for (const item of order.items) {
    const customParts: string[] = [];
    if (item.customization) {
      customParts.push(
        item.customization.size,
        item.customization.ice,
        item.customization.sugar
      );
      if (item.customization.extras.length > 0) {
        customParts.push(...item.customization.extras);
      }
    }
    const customSummary =
      customParts.length > 0 ? ` (${customParts.join(', ')})` : '';
    const lineTotal = formatRupiah(item.unitPrice * item.quantity);
    lines.push(`• ${item.quantity}x ${item.name}${customSummary} — ${lineTotal}`);
  }

  lines.push('', `*Subtotal:* ${formatRupiah(order.subtotal)}`);
  if (order.serviceFee > 0) {
    lines.push(`*Biaya Pengantaran:* ${formatRupiah(order.serviceFee)}`);
  }
  lines.push(`*Total Pembayaran:* ${formatRupiah(order.total)}`);

  if (order.notes) {
    lines.push(`*Catatan Barista:* ${order.notes}`);
  }

  lines.push('', 'Terima kasih! 🙏');
  return lines.join('\n');
}

export function buildReservationWhatsAppMessage(
  reservation: ReservationConfirmationData
): string {
  const lines: string[] = [
    `Halo *${SITE_CONFIG.brandName}* 🌸`,
    'Saya ingin mengonfirmasi reservasi meja berikut:',
    '',
    `*Kode Reservasi:* ${reservation.code}`,
    `*Nama:* ${reservation.name}`,
    `*No. WhatsApp:* ${reservation.phone}`,
    `*Tanggal:* ${formatDateIndonesia(reservation.date)}`,
    `*Jam:* ${reservation.time} WIB`,
    `*Jumlah Tamu:* ${reservation.guests} Orang`,
    `*Area Duduk:* ${reservation.zoneName}`,
    '',
    'Mohon konfirmasi ketersediaan mejanya. Terima kasih! 🙏',
  ];

  return lines.join('\n');
}
