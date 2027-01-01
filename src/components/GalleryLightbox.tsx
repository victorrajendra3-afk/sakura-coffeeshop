import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Flame,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DrinkItem,
  GalleryItem,
  SIGNATURE_DRINKS,
  formatRupiah,
} from '../data/menuData';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  onOrderDrink?: (drink: DrinkItem) => void;
  onOpenReservation?: () => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
  onOrderDrink,
  onOpenReservation,
}) => {
  const [displayIndex, setDisplayIndex] = useState<number>(activeIndex ?? 0);
  const isOpen = activeIndex !== null;
  const { rendered, visible } = useAnimatedPresence(isOpen, 220);

  useEffect(() => {
    if (activeIndex !== null) {
      setDisplayIndex(activeIndex);
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (!rendered) return null;
  const currentIdx = activeIndex ?? displayIndex;
  const activeItem = items[currentIdx];
  if (!activeItem) return null;

  const linkedDrink = activeItem.drinkId
    ? SIGNATURE_DRINKS.find((d) => d.id === activeItem.drinkId) ?? null
    : null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#18100C]/82 md:bg-[#18100C]/75 md:backdrop-blur-sm overflow-hidden transition-opacity duration-200 ease-out ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`Deskripsi ${linkedDrink ? linkedDrink.name : activeItem.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[88dvh] rounded-t-3xl sm:rounded-2xl overflow-hidden bg-[#FAF6F1] border-t sm:border border-[#E4D6C8] shadow-2xl flex flex-col transition-[transform,opacity] ${
          visible
            ? 'duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0 sm:scale-100 opacity-100'
            : 'duration-200 ease-in translate-y-full sm:translate-y-5 sm:scale-[0.95] opacity-90 sm:opacity-0'
        }`}
      >
        {/* Pinned Header */}
        <div className="shrink-0 px-5 pt-3 sm:pt-4 pb-3 border-b border-[#EAE0D5] bg-[#FAF6F1]">
          <div
            className="sm:hidden w-10 h-1 rounded-full bg-[#D9C8B8] mx-auto mb-2.5"
            aria-hidden="true"
          />
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs font-semibold text-[#B83B33] truncate">
                {activeItem.tag ?? activeItem.japaneseTitle}
              </span>
              <span aria-hidden="true" className="text-[#CBB5A2]">
                ·
              </span>
              <span className="text-xs text-[#7B6253] tabular-nums shrink-0">
                {currentIdx + 1} / {items.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 shrink-0 inline-flex items-center justify-center rounded-full bg-[#F3ECE3] text-[#2A1D17] hover:bg-[#2A1D17] hover:text-[#FAF6F1] transition-colors cursor-pointer"
              aria-label="Tutup deskripsi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content: Photo + Drink/Space Description */}
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain">
          {/* Photo Stage with Prev/Next */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] bg-[#1E1410] overflow-hidden">
            <img
              key={activeItem.id}
              src={activeItem.image}
              alt={linkedDrink ? linkedDrink.name : activeItem.title}
              decoding="async"
              className="w-full h-full object-cover animate-gallery-photo"
            />
            <button
              type="button"
              onClick={() =>
                onChangeIndex((currentIdx - 1 + items.length) % items.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full bg-[#1C120E]/72 text-[#FAF6F1] hover:bg-[#FAF6F1] hover:text-[#2A1D17] active:scale-95 transition-all cursor-pointer"
              aria-label="Foto sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((currentIdx + 1) % items.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full bg-[#1C120E]/72 text-[#FAF6F1] hover:bg-[#FAF6F1] hover:text-[#2A1D17] active:scale-95 transition-all cursor-pointer"
              aria-label="Foto berikutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Indicator Dots */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1C120E]/55">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeIndex(idx)}
                  aria-label={`Pilih foto ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === currentIdx
                      ? 'w-5 bg-[#FAF6F1]'
                      : 'w-1.5 bg-[#FAF6F1]/45'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Description Body */}
          <div
            key={`desc-${activeItem.id}`}
            className="p-5 sm:p-6 space-y-3.5 animate-popup-content"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-[#7D6354]">
                  {linkedDrink
                    ? linkedDrink.japaneseName
                    : activeItem.japaneseTitle}
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#2A1D17] mt-0.5 leading-snug">
                  {linkedDrink ? linkedDrink.name : activeItem.title}
                </h3>
              </div>

              {linkedDrink && (
                <span className="shrink-0 text-base sm:text-lg font-bold text-[#B83B33] tabular-nums pt-1">
                  {formatRupiah(linkedDrink.price)}
                </span>
              )}
            </div>

            <p className="text-sm text-[#4E3B31] leading-relaxed">
              {linkedDrink ? linkedDrink.description : activeItem.caption}
            </p>

            {linkedDrink ? (
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F3ECE3] text-xs font-medium text-[#4A362C]">
                  <Sparkles className="w-3.5 h-3.5 text-[#B83B33]" />
                  <span>{linkedDrink.origin}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F3ECE3] text-xs font-medium text-[#4A362C] tabular-nums">
                  <Flame className="w-3.5 h-3.5 text-[#B83B33]" />
                  <span>{linkedDrink.calories}</span>
                </span>
              </div>
            ) : (
              activeItem.highlights && (
                <div className="pt-1 flex flex-wrap items-center gap-2">
                  {activeItem.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1.5 rounded-xl bg-[#F3ECE3] text-xs font-medium text-[#4A362C]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              )
            )}
          </div>
        </div>

        {/* Pinned Footer CTA */}
        <div className="shrink-0 px-5 sm:px-6 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] border-t border-[#E7DACB] bg-[#F6EFE7] flex items-center gap-2.5">
          {linkedDrink && onOrderDrink ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderDrink(linkedDrink);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#2A1D17] hover:bg-[#3F2C23] active:scale-[0.98] text-[#FAF6F1] text-sm font-semibold transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Pesan Minuman Ini</span>
            </button>
          ) : (
            onOpenReservation && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenReservation();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#B83B33] hover:bg-[#962E27] active:scale-[0.98] text-[#FAF6F1] text-sm font-semibold transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reservasi Meja</span>
              </button>
            )
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-3 rounded-xl bg-[#EFE6DC] hover:bg-[#E5D7C8] active:scale-[0.98] text-[#2A1D17] text-sm font-semibold transition-all cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
