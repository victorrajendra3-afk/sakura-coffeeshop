import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import {
  CartCustomization,
  DrinkItem,
  EXTRA_OPTIONS,
  formatRupiah,
} from '../data/menuData';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';
import { isCoarsePointerDevice, triggerGlassRecoil } from '../utils/motion';
import {
  DrinkSplashOverlay,
  SplashEffectKind,
} from './DrinkSplashOverlay';

interface DrinkModalProps {
  drink: DrinkItem | null;
  onClose: () => void;
  onAddToCart: (
    drink: DrinkItem,
    quantity: number,
    customization: CartCustomization,
    unitPrice: number
  ) => void;
}

const ICE_OPTIONS: readonly {
  value: CartCustomization['ice'];
  shortLabel: string;
}[] = [
  { value: 'Normal Ice', shortLabel: 'Normal' },
  { value: 'Less Ice', shortLabel: 'Less Ice' },
  { value: 'No Ice', shortLabel: 'No Ice' },
];

const SUGAR_OPTIONS: readonly {
  value: CartCustomization['sugar'];
  shortLabel: string;
}[] = [
  { value: 'Normal 100%', shortLabel: 'Normal 100%' },
  { value: 'Less Sweet 50%', shortLabel: 'Less 50%' },
  { value: 'No Sugar 0%', shortLabel: 'Tanpa Gula' },
];

export const DrinkModal: React.FC<DrinkModalProps> = ({
  drink,
  onClose,
  onAddToCart,
}) => {
  const [displayDrink, setDisplayDrink] = useState<DrinkItem | null>(drink);
  const [size, setSize] = useState<'Regular' | 'Large'>('Regular');
  const [ice, setIce] = useState<CartCustomization['ice']>('Normal Ice');
  const [sugar, setSugar] = useState<CartCustomization['sugar']>('Normal 100%');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [spinPreview, setSpinPreview] = useState(false);
  const [previewHovered, setPreviewHovered] = useState(false);
  const [splashBurst, setSplashBurst] = useState<{
    nonce: number;
    kind: SplashEffectKind;
  }>({ nonce: 0, kind: 'default' });
  const recoilRef = useRef<HTMLDivElement | null>(null);

  const isOpen = drink !== null;
  const { rendered, visible } = useAnimatedPresence(isOpen, 220);

  const triggerBurst = useCallback((kind: SplashEffectKind) => {
    setSplashBurst((prev) => ({ nonce: prev.nonce + 1, kind }));
  }, []);

  const handleImpact = useCallback(() => {
    triggerGlassRecoil(recoilRef.current);
  }, []);

  useEffect(() => {
    if (!drink) return;
    setDisplayDrink(drink);
    setSize('Regular');
    setIce('Normal Ice');
    setSugar('Normal 100%');
    setSelectedExtras([]);
    setQuantity(1);
    setSpinPreview(!isCoarsePointerDevice());
    setPreviewHovered(false);

    // Mulai tuangan setelah pop-up selesai meluncur naik agar transisi tetap mulus 60fps
    const openPourTimer = window.setTimeout(() => {
      setSplashBurst((prev) => ({ nonce: prev.nonce + 1, kind: 'default' }));
    }, 220);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(openPourTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [drink, onClose]);

  if (!rendered || !displayDrink) return null;

  const sizeUpcharge = size === 'Large' ? 6000 : 0;
  const extrasTotal = selectedExtras.reduce((sum, id) => {
    const found = EXTRA_OPTIONS.find((o) => o.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  const unitPrice = displayDrink.price + sizeUpcharge + extrasTotal;
  const totalPrice = unitPrice * quantity;

  const handleSelectIce = (opt: CartCustomization['ice']) => {
    setIce(opt);
    if (opt === 'Normal Ice') {
      triggerBurst('ice-double');
    } else if (opt === 'Less Ice') {
      triggerBurst('ice-light');
    } else {
      triggerBurst('no-ice');
    }
  };

  const toggleExtra = (id: string) => {
    const willAdd = !selectedExtras.includes(id);
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (willAdd) {
      if (id === 'sakura-foam') triggerBurst('sakura-foam');
      else if (id === 'extra-shot') triggerBurst('extra-shot');
      else if (id === 'oat-milk') triggerBurst('oat-milk');
    }
  };

  const modalHoverKind: SplashEffectKind =
    ice === 'No Ice'
      ? 'no-ice'
      : ice === 'Less Ice'
        ? 'ice-light'
        : 'default';

  const handleConfirm = () => {
    const extraLabels = selectedExtras
      .map((id) => EXTRA_OPTIONS.find((o) => o.id === id)?.label)
      .filter((v): v is string => Boolean(v));

    onAddToCart(
      displayDrink,
      quantity,
      { size, ice, sugar, extras: extraLabels },
      unitPrice
    );
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6 bg-[#1C120E]/74 md:bg-[#1C120E]/60 md:backdrop-blur-sm overflow-hidden transition-opacity duration-200 ease-out ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Pesan dan atur ${displayDrink.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full md:max-w-3xl max-h-[92dvh] md:max-h-[86dvh] rounded-t-3xl md:rounded-2xl bg-[#FAF6F1] border-t md:border border-[#E5D7C8] shadow-2xl flex flex-col md:flex-row overflow-hidden transition-[transform,opacity] ${
          visible
            ? 'duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0 md:scale-100 opacity-100'
            : 'duration-200 ease-in translate-y-full md:translate-y-5 md:scale-[0.95] opacity-90 md:opacity-0'
        }`}
      >
        {/* Pinned Mobile Top Header */}
        <div className="md:hidden shrink-0 px-5 pt-3 pb-3 border-b border-[#E7DACB] bg-[#FAF6F1]">
          <div
            className="w-10 h-1 rounded-full bg-[#D9C8B8] mx-auto mb-2.5"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] text-[#7B6253] truncate">
                {displayDrink.categoryLabel} · {displayDrink.japaneseName}
              </p>
              <h3 className="font-serif text-lg font-bold text-[#2A1D17] truncate">
                {displayDrink.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full bg-[#F3ECE3] text-[#2A1D17] hover:bg-[#E7DACB] transition-colors cursor-pointer"
              aria-label="Tutup jendela pemesanan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Left (Desktop) / Compact Pinned Top Showcase (Mobile): Interactive Pouring Glass */}
        <div className="shrink-0 md:w-[42%] bg-[#F3ECE3] px-5 py-3.5 md:p-7 border-b md:border-b-0 md:border-r border-[#E7DACB] flex flex-row md:flex-col items-center md:justify-center gap-4 md:gap-0">
          <button
            type="button"
            onClick={() => triggerBurst(modalHoverKind)}
            onPointerEnter={(e) => {
              if (e.pointerType !== 'mouse') return;
              setPreviewHovered(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType !== 'mouse') return;
              setPreviewHovered(false);
            }}
            aria-label={`Putar ulang animasi tuang ${displayDrink.name}`}
            className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-56 md:h-56 shrink-0 flex items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B33]"
          >
            <div
              className={`relative w-full h-full rounded-full p-1.5 md:p-2 bg-[#FFFDF9] border border-[#E3D3C3] shadow-md md:shadow-lg ${
                spinPreview ? 'animate-cup-sway' : ''
              }`}
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-[#F6EFE7] relative">
                <div ref={recoilRef} className="w-full h-full">
                  <img
                    src={displayDrink.image}
                    alt={displayDrink.name}
                    decoding="async"
                    className="w-full h-full object-cover scale-105"
                  />
                </div>
                <DrinkSplashOverlay
                  drinkId={displayDrink.id}
                  active={previewHovered}
                  paused={!isOpen}
                  hoverKind={modalHoverKind}
                  burstNonce={splashBurst.nonce}
                  burstKind={splashBurst.kind}
                  repeatIntervalMs={4400}
                  onImpact={handleImpact}
                />
                {spinPreview && (
                  <div
                    className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-glass-sheen"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>
          </button>

          <div className="min-w-0 flex-1 md:flex-none md:mt-5 text-left md:text-center space-y-1">
            <p className="md:hidden text-xs text-[#5C483D] leading-snug line-clamp-2">
              {displayDrink.shortNote}
            </p>
            <p className="text-[11px] md:text-xs text-[#7B6253] truncate md:whitespace-normal">
              {displayDrink.origin}
            </p>
            <p className="text-[11px] md:text-xs text-[#7B6253] tabular-nums">
              {displayDrink.calories} ·{' '}
              <span className="text-[#966C57]">Ketuk gelas untuk tuang</span>
            </p>
          </div>
        </div>

        {/* Right (Desktop) / Main Area (Mobile): Pinned Header + Scrollable Options + Pinned Footer */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {/* Desktop Pinned Header */}
          <div className="hidden md:flex shrink-0 items-start justify-between gap-4 px-7 pt-6 pb-4 border-b border-[#EAE0D5]">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#7B6253]">
                <span>{displayDrink.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{displayDrink.japaneseName}</span>
              </div>
              <h3
                id="drink-modal-title"
                className="font-serif text-2xl font-bold text-[#2A1D17] mt-1"
              >
                {displayDrink.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full bg-[#F3ECE3] text-[#2A1D17] hover:bg-[#2A1D17] hover:text-[#FAF6F1] transition-colors cursor-pointer"
              aria-label="Tutup jendela pemesanan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Customization Options */}
          <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-5 md:px-7 py-4 md:py-5 space-y-4">
            <p className="hidden md:block text-sm text-[#5C483D] leading-relaxed">
              {displayDrink.description}
            </p>

            {/* Size */}
            <div>
              <p className="text-xs font-semibold text-[#2A1D17] mb-2">
                Ukuran Gelas
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {(['Regular', 'Large'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSize(opt)}
                    className={`px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer min-w-0 ${
                      size === opt
                        ? 'bg-[#2A1D17] text-[#FAF6F1] border-[#2A1D17]'
                        : 'bg-[#FFFDF9] text-[#2A1D17] border-[#E4D6C8] hover:border-[#B89A82]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{opt}</div>
                    <div
                      className={`text-[11px] tabular-nums mt-0.5 truncate ${
                        size === opt ? 'text-[#E3D3C3]' : 'text-[#7B6253]'
                      }`}
                    >
                      {opt === 'Regular'
                        ? '350 ml · Standar'
                        : '480 ml · +Rp 6.000'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Ice Level (Compact 3-column row) */}
            <div>
              <p className="text-xs font-semibold text-[#2A1D17] mb-2">
                Tingkat Es
              </p>
              <div className="grid grid-cols-3 gap-2">
                {ICE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectIce(opt.value)}
                    className={`px-2 py-2.5 text-xs rounded-xl border text-center transition-colors cursor-pointer truncate ${
                      ice === opt.value
                        ? 'bg-[#2A1D17] text-[#FAF6F1] border-[#2A1D17] font-semibold'
                        : 'bg-[#FFFDF9] text-[#4A362C] border-[#E4D6C8] hover:border-[#B89A82]'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Sugar Level (Compact 3-column row) */}
            <div>
              <p className="text-xs font-semibold text-[#2A1D17] mb-2">
                Tingkat Manis
              </p>
              <div className="grid grid-cols-3 gap-2">
                {SUGAR_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSugar(opt.value)}
                    className={`px-2 py-2.5 text-xs rounded-xl border text-center transition-colors cursor-pointer truncate ${
                      sugar === opt.value
                        ? 'bg-[#2A1D17] text-[#FAF6F1] border-[#2A1D17] font-semibold'
                        : 'bg-[#FFFDF9] text-[#4A362C] border-[#E4D6C8] hover:border-[#B89A82]'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* Extras */}
            <div>
              <p className="text-xs font-semibold text-[#2A1D17] mb-2">
                Tambahan Opsional
              </p>
              <div className="space-y-2">
                {EXTRA_OPTIONS.map((extra) => {
                  const checked = selectedExtras.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra.id)}
                      className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-xs transition-colors cursor-pointer ${
                        checked
                          ? 'bg-[#F8EAE3] border-[#B83B33] text-[#2A1D17]'
                          : 'bg-[#FFFDF9] border-[#E4D6C8] text-[#4A362C] hover:border-[#B89A82]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 font-medium min-w-0 truncate">
                        <span
                          className={`w-4 h-4 shrink-0 rounded flex items-center justify-center border ${
                            checked
                              ? 'bg-[#B83B33] border-[#B83B33] text-white'
                              : 'border-[#CBB9A8]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="truncate">{extra.label}</span>
                      </span>
                      <span className="tabular-nums text-[#6E5445] shrink-0">
                        +{formatRupiah(extra.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Pinned Bottom Quantity & CTA Footer */}
          <div className="shrink-0 px-5 md:px-7 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-[#E6D9CB] bg-[#F6EFE7] flex items-center gap-3">
            <div className="inline-flex items-center gap-1 bg-[#FFFDF9] border border-[#E4D6C8] rounded-xl p-1 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#2A1D17] hover:bg-[#F3ECE3] transition-colors cursor-pointer"
                aria-label="Kurangi jumlah"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-sm font-semibold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#2A1D17] hover:bg-[#F3ECE3] transition-colors cursor-pointer"
                aria-label="Tambah jumlah"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirm}
              className="flex-1 min-w-0 inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#2A1D17] hover:bg-[#3F2C23] text-[#FAF6F1] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <span className="sm:hidden truncate">Pesan</span>
              <span className="hidden sm:inline truncate">
                Tambah ke Keranjang
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums shrink-0">
                {formatRupiah(totalPrice)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
