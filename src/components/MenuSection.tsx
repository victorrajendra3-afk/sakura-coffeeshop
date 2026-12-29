import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import {
  DrinkCategory,
  DrinkItem,
  KISSATEN_PAIRINGS,
  PairingItem,
  SIGNATURE_DRINKS,
  formatRupiah,
} from '../data/menuData';
import { isCoarsePointerDevice, triggerGlassRecoil } from '../utils/motion';
import { DrinkSplashOverlay } from './DrinkSplashOverlay';
import { KumoCloudAccent, SakuraBlossomIcon } from './JapaneseMotifs';

interface MenuSectionProps {
  paused?: boolean;
  onOrderDrink: (drink: DrinkItem) => void;
  onAddPairing: (pairing: PairingItem) => void;
}

const CATEGORY_TABS: readonly { id: DrinkCategory; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'signature', label: 'Signature' },
  { id: 'matcha', label: 'Matcha' },
  { id: 'espresso', label: 'Espresso' },
];

interface MenuDrinkCardProps {
  drink: DrinkItem;
  paused: boolean;
  onOrder: (drink: DrinkItem) => void;
}

const MenuDrinkCard: React.FC<MenuDrinkCardProps> = ({
  drink,
  paused,
  onOrder,
}) => {
  const [hovered, setHovered] = useState(false);
  const [scrollBurstNonce, setScrollBurstNonce] = useState(0);
  const cardRef = useRef<HTMLElement | null>(null);
  const recoilRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const handleImpact = useCallback(() => {
    triggerGlassRecoil(recoilRef.current);
  }, []);

  // Di HP / layar sentuh, otomatis racik 1 kali saat kartu minuman masuk tengah layar
  useEffect(() => {
    if (!isCoarsePointerDevice() || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const node = cardRef.current;
    if (!node) return;

    let wasInView = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const inView = Boolean(entries[0]?.isIntersecting);
        if (inView && !wasInView && !pausedRef.current) {
          setScrollBurstNonce((n) => n + 1);
        }
        wasInView = inView;
      },
      { threshold: 0.72, rootMargin: '-8% 0px -8% 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      onPointerEnter={(e) => {
        // Hindari synthetic hover saat layar disentuh jari di HP (cegah double-trigger saat tap!)
        if (e.pointerType !== 'mouse') return;
        setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        setHovered(false);
      }}
      className="menu-drink-card group flex flex-col rounded-2xl bg-[#FFFDF9] border border-[#EAE0D5] hover:border-[#D5C0AE] transition-all duration-200 hover:-translate-y-0.5 overflow-hidden"
    >
      <button
        type="button"
        onClick={() => {
          setHovered(false);
          onOrder(drink);
        }}
        className="relative aspect-square w-full bg-[#F6EFE7] overflow-hidden p-5 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B83B33]"
        aria-label={`Pesan dan atur ${drink.name}`}
      >
        <div className="menu-drink-disc relative w-full h-full rounded-full overflow-hidden shadow-[0_14px_28px_rgba(42,29,23,0.12)] border border-[#EDE2D6] bg-[#FAF6F1]">
          <div ref={recoilRef} className="w-full h-full">
            <img
              src={drink.image}
              alt={drink.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center scale-[1.06]"
            />
          </div>
          <DrinkSplashOverlay
            drinkId={drink.id}
            active={hovered}
            paused={paused}
            burstNonce={scrollBurstNonce}
            repeatIntervalMs={4200}
            onImpact={handleImpact}
          />
        </div>
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#7D6354]">
            <span>{drink.categoryLabel}</span>
            {drink.featuredTag && (
              <span className="text-[#B83B33] font-medium">
                {drink.featuredTag}
              </span>
            )}
          </div>

          <h3 className="font-serif text-lg font-bold text-[#2A1D17] mt-1">
            {drink.name}
          </h3>
          <p className="text-xs text-[#7D6354]">{drink.japaneseName}</p>
          <p className="text-xs text-[#5E4A3E] leading-relaxed mt-2 line-clamp-2">
            {drink.shortNote}
          </p>
        </div>

        <div className="mt-4 pt-3.5 border-t border-[#F0E7DD] flex items-center justify-between gap-2">
          <span className="text-base font-bold text-[#2A1D17] tabular-nums">
            {formatRupiah(drink.price)}
          </span>
          <button
            type="button"
            onClick={() => {
              setHovered(false);
              onOrder(drink);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FAF6F1] bg-[#2A1D17] hover:bg-[#3F2C23] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            aria-label={`Pesan dan atur ${drink.name}`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Pesan</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export const MenuSection: React.FC<MenuSectionProps> = ({
  paused = false,
  onOrderDrink,
  onAddPairing,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<DrinkCategory>('all');

  const filteredDrinks = useMemo(() => {
    if (selectedCategory === 'all') return SIGNATURE_DRINKS;
    return SIGNATURE_DRINKS.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="menu" className="relative py-16 lg:py-20 scroll-mt-20">
      <KumoCloudAccent className="hidden xl:block absolute top-14 right-6 w-36 opacity-70" />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Segmented Category Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5">
              <SakuraBlossomIcon className="w-5 h-5" />
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2A1D17]">
                Our Menu
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#5E4A3E] mt-2 max-w-xl">
              Racikan dingin khas Sakura Coffee dengan lapisan crema, susu
              segar, dan teh Jepang pilihan. Pilih Pesan untuk mengatur ukuran,
              es, tingkat manis, dan tambahan favorit Anda.
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFE6DC] self-start md:self-auto"
            role="tablist"
            aria-label="Filter kategori menu"
          >
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === tab.id
                    ? 'bg-[#FFFDF9] text-[#2A1D17] shadow-xs'
                    : 'text-[#6A5346] hover:text-[#2A1D17]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Signature Iced Drinks Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDrinks.map((drink) => (
            <MenuDrinkCard
              key={drink.id}
              drink={drink}
              paused={paused}
              onOrder={onOrderDrink}
            />
          ))}
        </div>

        {/* Kyoto Kissaten Pour-Over & Wagashi Pairing Menu Board */}
        <div className="mt-12 pt-10 border-t border-[#E6D9CB]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
            <h3 className="font-serif text-2xl font-bold text-[#2A1D17]">
              Seduh Manual &amp; Kue Khas Jepang
            </h3>
            <p className="text-xs text-[#7D6354]">
              Kyoto Kissaten Selection · Disajikan hangat &amp; segar setiap hari
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
            {KISSATEN_PAIRINGS.map((item) => (
              <div
                key={item.id}
                className="py-4 border-b border-[#EAE0D5] flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h4 className="font-serif text-base font-semibold text-[#2A1D17]">
                      {item.name}
                    </h4>
                    <span className="text-xs text-[#8A7162]">
                      {item.japaneseName}
                    </span>
                  </div>
                  <p className="text-xs text-[#645044] mt-1 leading-relaxed">
                    {item.note}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 pt-0.5">
                  <span className="text-sm font-semibold text-[#2A1D17] tabular-nums">
                    {formatRupiah(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddPairing(item)}
                    className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[#D7C6B6] text-[#2A1D17] hover:bg-[#2A1D17] hover:text-[#FAF6F1] hover:border-[#2A1D17] transition-colors cursor-pointer"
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
    </section>
  );
};
