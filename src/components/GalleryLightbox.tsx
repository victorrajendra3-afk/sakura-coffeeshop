import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryItem } from '../data/menuData';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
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

  if (activeIndex === null) return null;
  const activeItem = items[activeIndex];
  if (!activeItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#18100C]/90 md:bg-[#18100C]/85 md:backdrop-blur-sm overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Galeri Foto Sakura Coffee"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90dvh] rounded-2xl overflow-hidden bg-[#241813] border border-[#443127] shadow-2xl flex flex-col">
        {/* Pinned Header */}
        <div className="shrink-0 px-4 sm:px-5 py-3 border-b border-[#3A2921] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-xs text-[#F2B5C4] truncate">
              {activeItem.japaneseTitle}
            </span>
            <span aria-hidden="true" className="text-[#6F5648]">
              ·
            </span>
            <span className="text-xs text-[#B9A493] tabular-nums shrink-0">
              {activeIndex + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-full bg-[#36251D] text-[#FAF6F1] hover:bg-[#FAF6F1] hover:text-[#2A1D17] transition-colors cursor-pointer"
            aria-label="Tutup galeri"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative aspect-[4/3] sm:aspect-[16/10] shrink-0 bg-[#18100C]">
          <img
            src={activeItem.image}
            alt={activeItem.title}
            decoding="async"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={() =>
              onChangeIndex((activeIndex - 1 + items.length) % items.length)
            }
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full bg-[#1C120E]/75 text-[#FAF6F1] hover:bg-[#FAF6F1] hover:text-[#2A1D17] transition-colors cursor-pointer"
            aria-label="Foto sebelumnya"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-full bg-[#1C120E]/75 text-[#FAF6F1] hover:bg-[#FAF6F1] hover:text-[#2A1D17] transition-colors cursor-pointer"
            aria-label="Foto berikutnya"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Caption */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 text-[#FAF6F1]">
          <h3 className="font-serif text-lg sm:text-xl font-bold">
            {activeItem.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#D6C6B8] mt-1 leading-relaxed">
            {activeItem.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
