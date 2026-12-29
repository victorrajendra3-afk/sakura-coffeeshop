import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import {
  DrinkCategory,
  DrinkItem,
  KISSATEN_PAIRINGS,
  PairingItem,
  SIGNATURE_DRINKS,
  formatRupiah,
} from '../../data/menuData';
import { triggerGlassRecoil } from '../../utils/motion';
import { DrinkSplashOverlay } from '../DrinkSplashOverlay';
import { SakuraBlossomIcon } from '../JapaneseMotifs';

interface MobileMenuViewProps {
  paused: boolean;
  onOrderDrink: (drink: DrinkItem) => void;
  onAddPairing: (pairing: PairingItem) => void;
}

const CATEGORY_TABS: readonly { id: DrinkCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'signature', label: 'Signature' },
  { id: 'matcha', label: 'Matcha' },
  { id: 'espresso', label: 'Espresso' },
];

interface MobileDrinkTileProps {
  drink: DrinkItem;
  paused: boolean;
  index: number;
  onOrder: (drink: DrinkItem) => void;
}

const MobileDrinkTile: React.FC<MobileDrinkTileProps> = ({
  drink,
  paused,
  index,
  onOrder,
}) => {
  const [burstNonce, setBurstNonce] = useState(0);
  const tileRef = useRef<HTMLElement | null>(null);
  const recoilRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const handleImpact = useCallback(() => {
    triggerGlassRecoil(recoilRef.current);
  }, []);

  // Racik satu per satu saat kartu masuk viewport agar ringan & elegan di HP
  useEffect(() => {
    const node = tileRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let triggered = false;
    let timerId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !triggered && !pausedRef.current) {
          triggered = true;
          timerId = window.setTimeout(() => {
            if (!pausedRef.current) {
              setBurstNonce((n) => n + 1);
            }
          }, (index % 2) * 320 + 120);
        }
      },
      { threshold: 0.65 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (timerId) window.clearTimeout(timerId);
    };
  }, [index]);

  return (
    <article
      ref={tileRef}
      className="flex flex-col rounded-2xl bg-[#FFFDF9] border border-[#EAE0D5] overflow-hidden shadow-[0_6px_18px_rgba(42,29,23,0.04)]"
    >
      <button
        type="button"
        onClick={() => onOrder(drink)}
        className="relative aspect-square w-full bg-[#F6EFE7] p-3 flex items-center justify-center cursor-pointer"
        aria-label={`Pesan dan atur ${drink.name}`}
      >
        {drink.featuredTag && (
          <span className="absolute top-2 left-2 z-30 px-2 py-0.5 rounded-full bg-[#2A1D17]/88 text-[#FAF6F1] text-[10px] font-medium">
            {drink.featuredTag}
          </span>
        )}
        <div className="relative w-full h-full rounded-full overflow-hidden border border-[#EDE2D6] bg-[#FAF6F1] shadow-[0_8px_18px_rgba(42,29,23,0.1)]">
          <div ref={recoilRef} className="w-full h-full">
            <img
              src={drink.image}
              alt={drink.name}
              decoding="async"
              className="w-full h-full object-cover object-center scale-[1.06]"
            />
          </div>
          <DrinkSplashOverlay
            drinkId={drink.id}
            active={false}
            paused={paused}
            burstNonce={burstNonce}
            onImpact={handleImpact}
          />
        </div>
      </button>

      <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <h3 className="font-serif text-[15px] font-bold text-[#2A1D17] leading-snug line-clamp-1">
            {drink.name}
          </h3>
          <p className="text-[11px] text-[#7D6354] truncate">
            {drink.japaneseName}
          </p>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold text-[#B83B33] tabular-nums">
            {formatRupiah(drink.price)}
          </p>
          <button
            type="button"
            onClick={() => onOrder(drink)}
            className="w-full inline-flex items-center justify-center gap-1 py-2 px-3 rounded-xl bg-[#2A1D17] active:bg-[#3F2C23] text-[#FAF6F1] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Pesan</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export const MobileMenuView: React.FC<MobileMenuViewProps> = ({
  paused,
  onOrderDrink,
  onAddPairing,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<DrinkCategory>('all');

  const filteredDrinks = useMemo(() => {
    if (selectedCategory === 'all') return SIGNATURE_DRINKS;
    return SIGNATURE_DRINKS.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  const pourOvers = useMemo(
    () => KISSATEN_PAIRINGS.filter((i) => i.category === 'Pour Over & Tea'),
    []
  );
  const pastries = useMemo(
    () => KISSATEN_PAIRINGS.filter((i) => i.category === 'Japanese Pastry'),
    []
  );

  return (
    <div className="pb-6">
      {/* Compact Catalog App Header */}
      <div className="bg-[#2A1D17] text-[#FAF6F1] px-4 py-4">
        <div className="flex items-center gap-2">
          <SakuraBlossomIcon className="w-4 h-4" />
          <span className="text-[11px] text-[#F2B5C4] font-medium tracking-wide">
            メニュー · Daftar Racikan
          </span>
        </div>
        <h1 className="font-serif text-2xl font-bold mt-1">Our Menu</h1>
        <p className="text-xs text-[#D6C6B8] mt-0.5">
          Pilih Pesan untuk mengatur ukuran, tingkat es, manis, dan tambahan.
        </p>
      </div>

      {/* Sticky Category Filter Bar */}
      <div className="sticky top-14 z-20 bg-[#FAF6F1]/96 border-b border-[#EAE0D5] px-4 py-2.5">
        <div
          className="flex items-center gap-1.5 overflow-x-auto"
          role="tablist"
          aria-label="Filter kategori menu"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#2A1D17] text-[#FAF6F1]'
                    : 'bg-[#EFE6DC] text-[#5E4A3E]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 pt-4 space-y-6">
        {/* 2-Column Compact Signature Iced Drinks Grid */}
        <div>
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="font-serif text-lg font-bold text-[#2A1D17]">
              Signature Iced Drinks
            </h2>
            <span className="text-[11px] text-[#7D6354] tabular-nums">
              {filteredDrinks.length} menu
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {filteredDrinks.map((drink, idx) => (
              <MobileDrinkTile
                key={drink.id}
                drink={drink}
                paused={paused}
                index={idx}
                onOrder={onOrderDrink}
              />
            ))}
          </div>
        </div>

        {/* Pour Over & Tea Cards */}
        <div>
          <h2 className="font-serif text-lg font-bold text-[#2A1D17] mb-2.5">
            Seduh Manual &amp; Teh Kyoto
          </h2>
          <div className="space-y-2.5">
            {pourOvers.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#EAE0D5] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="font-serif text-sm font-bold text-[#2A1D17]">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-[#8A7162]">
                    {item.japaneseName}
                  </p>
                  <p className="text-[11px] text-[#645044] mt-1 line-clamp-2 leading-relaxed">
                    {item.note}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="text-xs font-bold text-[#2A1D17] tabular-nums">
                    {formatRupiah(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddPairing(item)}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-xl bg-[#2A1D17] active:bg-[#3F2C23] text-[#FAF6F1] cursor-pointer"
                    aria-label={`Tambah ${item.name} ke keranjang`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Japanese Pastry Cards */}
        <div>
          <h2 className="font-serif text-lg font-bold text-[#2A1D17] mb-2.5">
            Kue &amp; Wagashi Jepang
          </h2>
          <div className="space-y-2.5">
            {pastries.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#EAE0D5] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <h3 className="font-serif text-sm font-bold text-[#2A1D17]">
                    {item.name}
                  </h3>
                  <p className="text-[11px] text-[#8A7162]">
                    {item.japaneseName}
                  </p>
                  <p className="text-[11px] text-[#645044] mt-1 line-clamp-2 leading-relaxed">
                    {item.note}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="text-xs font-bold text-[#2A1D17] tabular-nums">
                    {formatRupiah(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddPairing(item)}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-xl bg-[#2A1D17] active:bg-[#3F2C23] text-[#FAF6F1] cursor-pointer"
                    aria-label={`Tambah ${item.name} ke keranjang`}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
