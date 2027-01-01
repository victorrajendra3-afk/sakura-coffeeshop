import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/menuData';
import { SakuraBlossomIcon } from '../JapaneseMotifs';
import { MobileTabId } from './MobileHomeView';

interface MobileGalleryViewProps {
  onOpenLightbox: (index: number) => void;
  onNavigateTab: (tab: MobileTabId) => void;
}

export const MobileGalleryView: React.FC<MobileGalleryViewProps> = ({
  onOpenLightbox,
  onNavigateTab,
}) => {
  const leadPhoto = GALLERY_ITEMS[0];
  const secondaryPhotos = GALLERY_ITEMS.slice(1, 3);
  const closingPhoto = GALLERY_ITEMS[3];

  return (
    <div className="px-4 pt-4 pb-6 space-y-5">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <SakuraBlossomIcon className="w-4 h-4" />
          <span className="text-[11px] font-semibold text-[#7D6354] tracking-wide">
            写真館 · Galeri Kedai
          </span>
        </div>
        <h1 className="font-serif text-2xl font-bold text-[#2A1D17] mt-1">
          Galeri Sakura Coffee
        </h1>
        <p className="text-xs text-[#5E4A3E] mt-0.5">
          Ketuk foto untuk melihat deskripsi minuman &amp; detail suasana.
        </p>
      </div>

      {/* Pure Photo-Only Mosaic Grid (deskripsi muncul di Pop-Up saat foto diklik) */}
      <div className="space-y-3">
        {leadPhoto && (
          <button
            type="button"
            onClick={() => onOpenLightbox(0)}
            className="w-full block rounded-3xl overflow-hidden bg-[#E9DDD0] border border-[#E4D6C8] shadow-xs active:scale-[0.99] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B33]"
            aria-label={`Lihat deskripsi ${leadPhoto.title}`}
          >
            <div className="aspect-[16/10] w-full">
              <img
                src={leadPhoto.image}
                alt={leadPhoto.title}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </button>
        )}

        <div className="grid grid-cols-2 gap-3">
          {secondaryPhotos.map((item, offset) => {
            const idx = offset + 1;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className="w-full block rounded-2xl overflow-hidden bg-[#F3ECE3] border border-[#EAE0D5] shadow-xs active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B33]"
                aria-label={`Lihat deskripsi ${item.title}`}
              >
                <div className="aspect-[4/5] w-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {closingPhoto && (
          <button
            type="button"
            onClick={() => onOpenLightbox(3)}
            className="w-full block rounded-3xl overflow-hidden bg-[#F3ECE3] border border-[#EAE0D5] shadow-xs active:scale-[0.99] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B33]"
            aria-label={`Lihat deskripsi ${closingPhoto.title}`}
          >
            <div className="aspect-[16/10] w-full">
              <img
                src={closingPhoto.image}
                alt={closingPhoto.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </button>
        )}
      </div>

      {/* Bottom Invitation Card */}
      <div className="rounded-2xl bg-[#F3ECE3] border border-[#E7DACB] p-4 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-serif text-base font-bold text-[#2A1D17]">
            Ingin berkunjung langsung?
          </p>
          <p className="text-xs text-[#645044] mt-0.5">
            Pesan sudut tatami atau jendela taman favorit Anda.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigateTab('reserve')}
          className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#2A1D17] text-[#FAF6F1] text-xs font-semibold cursor-pointer"
        >
          <span>Reservasi</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
