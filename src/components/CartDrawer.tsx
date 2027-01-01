import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { CartItem, formatRupiah } from '../data/menuData';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';
import {
  OrderReceiptData,
  buildOrderWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { WaBrandSeal } from './JapaneseMotifs';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>(
    'pickup'
  );
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [orderReceipt, setOrderReceipt] = useState<OrderReceiptData | null>(
    null
  );

  const { rendered, visible } = useAnimatedPresence(open, 240);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!rendered) {
      setOrderReceipt(null);
    }
  }, [rendered]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, handleClose]);

  if (!rendered) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const serviceFee =
    items.length === 0
      ? 0
      : fulfillment === 'delivery'
        ? SITE_CONFIG.deliveryFee
        : 0;
  const total = subtotal + serviceFee;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const code = `SKR-${Math.floor(1000 + Math.random() * 9000)}`;
    const trimmedNotes = notes.trim();
    const receipt: OrderReceiptData = {
      code,
      name: customerName.trim() || 'Tamu Sakura',
      mode: fulfillment,
      phone: fulfillment === 'delivery' ? customerPhone.trim() : undefined,
      address: fulfillment === 'delivery' ? deliveryAddress.trim() : undefined,
      notes: trimmedNotes || undefined,
      items: items.map((item) => ({ ...item })),
      subtotal,
      serviceFee,
      total,
    };

    setOrderReceipt(receipt);
    onClearCart();
    setNotes('');
  };

  const whatsappOrderUrl = orderReceipt
    ? buildWhatsAppUrl(buildOrderWhatsAppMessage(orderReceipt))
    : '';

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-[#1C120E]/68 md:bg-[#1C120E]/55 md:backdrop-blur-xs overflow-hidden transition-opacity duration-220 ease-out ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Belanja Sakura Coffee"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className={`w-full max-w-md h-[100dvh] bg-[#FAF6F1] border-l border-[#E4D6C8] shadow-2xl flex flex-col overflow-hidden transition-transform ${
          visible
            ? 'duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] translate-x-0'
            : 'duration-220 ease-in translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="shrink-0 px-5 sm:px-6 py-4 sm:py-5 border-b border-[#E7DACB] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="font-serif text-xl font-bold text-[#2A1D17]">
              Keranjang Pesanan
            </h2>
            <p className="text-xs text-[#7B6253] mt-0.5">
              Disiapkan segar oleh barista kami
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full bg-[#F3ECE3] text-[#2A1D17] hover:bg-[#2A1D17] hover:text-[#FAF6F1] transition-colors cursor-pointer"
            aria-label="Tutup keranjang"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-5 sm:px-6 py-5">
          {orderReceipt ? (
            <div className="py-6 text-center space-y-4 animate-popup-content">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EBF3E8] text-[#3B6B32] flex items-center justify-center animate-badge-pop">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#7B6253]">
                  Pesanan Siap Dikonfirmasi · {orderReceipt.code}
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#2A1D17]">
                  Arigatou, {orderReceipt.name}
                </h3>
                <p className="text-sm text-[#5C483D] max-w-xs mx-auto leading-relaxed">
                  {orderReceipt.mode === 'pickup'
                    ? 'Kirim ringkasan pesanan ini ke WhatsApp agar barista kami segera menyeduh minuman Anda.'
                    : 'Kirim ringkasan pesanan & alamat pengantaran ke WhatsApp agar tim kami segera memprosesnya.'}
                </p>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-[#F3ECE3] text-left text-sm space-y-2">
                <div className="flex justify-between gap-2">
                  <span className="text-[#5C483D]">Metode</span>
                  <span className="font-semibold text-[#2A1D17]">
                    {orderReceipt.mode === 'pickup'
                      ? 'Ambil di Kedai'
                      : 'Antar ke Alamat'}
                  </span>
                </div>
                {orderReceipt.address && (
                  <div className="flex justify-between gap-4">
                    <span className="text-[#5C483D] shrink-0">Alamat</span>
                    <span className="font-medium text-[#2A1D17] text-right text-xs leading-snug">
                      {orderReceipt.address}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-2 pt-2 border-t border-[#E4D6C8]">
                  <span className="text-[#5C483D]">Total Pembayaran</span>
                  <span className="font-semibold text-[#2A1D17] tabular-nums">
                    {formatRupiah(orderReceipt.total)}
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-2.5">
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#1F7A4C] hover:bg-[#18623D] text-[#FAF6F1] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim Pesanan via WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3 rounded-xl bg-[#2A1D17] hover:bg-[#3F2C23] text-[#FAF6F1] text-sm font-semibold transition-colors cursor-pointer"
                >
                  Kembali ke Menu
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F3ECE3] text-[#7B6253] flex items-center justify-center">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2A1D17]">
                Keranjang masih kosong
              </h3>
              <p className="text-sm text-[#6C5649] max-w-xs mx-auto">
                Pilih minuman favorit dari etalase berputar atau daftar menu
                kissaten kami.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Fulfillment Switch */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EFE6DC]">
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-[#FFFDF9] text-[#2A1D17] shadow-xs'
                      : 'text-[#6A5346] hover:text-[#2A1D17]'
                  }`}
                >
                  Ambil di Kedai
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'bg-[#FFFDF9] text-[#2A1D17] shadow-xs'
                      : 'text-[#6A5346] hover:text-[#2A1D17]'
                  }`}
                >
                  Antar (+{formatRupiah(SITE_CONFIG.deliveryFee)})
                </button>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#EAE0D5]">
                {items.map((item) => (
                  <li key={item.cartKey} className="py-4 flex gap-3.5">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        decoding="async"
                        className="w-16 h-16 rounded-xl object-cover bg-[#F3ECE3] shrink-0"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-xl bg-[#F3ECE3] flex items-center justify-center shrink-0">
                        <WaBrandSeal size={34} />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold text-[#2A1D17] truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs text-[#7B6253]">
                            {item.japaneseName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartKey)}
                          className="p-1 text-[#8D7464] hover:text-[#B83B33] transition-colors cursor-pointer"
                          aria-label={`Hapus ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {item.customization && (
                        <p className="text-[11px] text-[#6E5648] mt-1 leading-snug">
                          {item.customization.size} · {item.customization.ice} ·{' '}
                          {item.customization.sugar}
                          {item.customization.extras.length > 0
                            ? ` · ${item.customization.extras.join(', ')}`
                            : ''}
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-sm font-semibold text-[#2A1D17] tabular-nums">
                          {formatRupiah(item.unitPrice * item.quantity)}
                        </span>
                        <div className="inline-flex items-center gap-1 bg-[#FFFDF9] border border-[#E4D6C8] rounded-lg p-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            className="w-7 h-7 inline-flex items-center justify-center rounded text-[#2A1D17] hover:bg-[#F3ECE3] cursor-pointer"
                            aria-label="Kurangi"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            className="w-7 h-7 inline-flex items-center justify-center rounded text-[#2A1D17] hover:bg-[#F3ECE3] cursor-pointer"
                            aria-label="Tambah"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Customer Details */}
              <form
                id="sakura-checkout-form"
                onSubmit={handleCheckout}
                className="space-y-3 pt-2"
              >
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-xs font-medium text-[#4A362C] mb-1"
                  >
                    Nama Pemesan
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Contoh: Hana Pratiwi"
                    className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm rounded-xl bg-[#FFFDF9] border border-[#E2D4C6] text-[#2A1D17] placeholder:text-[#A38E7F] focus:outline-none focus:border-[#2A1D17]"
                  />
                </div>

                {fulfillment === 'delivery' && (
                  <>
                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-xs font-medium text-[#4A362C] mb-1"
                      >
                        Nomor WhatsApp Penerima
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Contoh: 0812-3456-7890"
                        className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm rounded-xl bg-[#FFFDF9] border border-[#E2D4C6] text-[#2A1D17] placeholder:text-[#A38E7F] focus:outline-none focus:border-[#2A1D17]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="order-address"
                        className="block text-xs font-medium text-[#4A362C] mb-1"
                      >
                        Alamat Pengantaran Lengkap
                      </label>
                      <textarea
                        id="order-address"
                        rows={2}
                        required
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        placeholder="Nama jalan, nomor rumah/gedung, dan patokan"
                        className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm rounded-xl bg-[#FFFDF9] border border-[#E2D4C6] text-[#2A1D17] placeholder:text-[#A38E7F] focus:outline-none focus:border-[#2A1D17] resize-none"
                      />
                    </div>
                  </>
                )}

                <div>
                  <label
                    htmlFor="order-note"
                    className="block text-xs font-medium text-[#4A362C] mb-1"
                  >
                    Catatan Barista (opsional)
                  </label>
                  <input
                    id="order-note"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mis. sedotan kertas, kurangi es sedikit"
                    className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm rounded-xl bg-[#FFFDF9] border border-[#E2D4C6] text-[#2A1D17] placeholder:text-[#A38E7F] focus:outline-none focus:border-[#2A1D17]"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && !orderReceipt && (
          <div className="shrink-0 px-5 sm:px-6 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#E7DACB] bg-[#F6EFE7] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5E4A3E]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatRupiah(subtotal)}</span>
              </div>
              {serviceFee > 0 && (
                <div className="flex justify-between text-[#5E4A3E]">
                  <span>Biaya Pengantaran</span>
                  <span className="tabular-nums">
                    {formatRupiah(serviceFee)}
                  </span>
                </div>
              )}
              <div className="flex justify-between font-semibold text-[#2A1D17] pt-1.5 border-t border-[#E4D6C8]">
                <span>Total</span>
                <span className="tabular-nums">{formatRupiah(total)}</span>
              </div>
            </div>
            <button
              type="submit"
              form="sakura-checkout-form"
              className="w-full py-3.5 rounded-xl bg-[#2A1D17] hover:bg-[#3F2C23] text-[#FAF6F1] text-sm font-semibold transition-colors cursor-pointer"
            >
              Konfirmasi Pesanan
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
