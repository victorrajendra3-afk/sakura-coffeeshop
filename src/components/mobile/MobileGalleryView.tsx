import React from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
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
      {/* Editorial Lookbook Header */}
      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <SakuraBlossomIcon className="w-4 h-4" />
            <span className="text-[11px] font-semibold text-[#7D6354] tracking-wide">
              写真館 · Lookbook Kedai
            </span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#2A1D17] mt-1">
            Galeri Sakura Coffee
          </h1>
          <p className="text-xs text-[#5E4A3E] mt-0.5">
            Ketuk foto mana saja untuk melihat detail layar penuh.
          </p>
        </div>
      </div>

      {/* Asymmetric Magazine Lookbook Grid */}
      <div className="space-y-3">
        {/* Featured Lead Wide Card */}
        {leadPhoto && (
          <button
            type="button"
            onClick={() => onOpenLightbox(0)}
            className="w-full text-left rounded-3xl overflow-hidden bg-[#241813] border border-[#E4D6C8] shadow-xs cursor-pointer block"
            aria-label={`Perbesar foto ${leadPhoto.title}`}
          >
            <div className="relative aspect-[16/10] bg-[#E9DDD0]">
              <img
                src={leadPhoto.image}
                alt={leadPhoto.title}
                decoding="async"
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#1C120E]/65 text-[#FAF6F1] inline-flex items-center justify-center">
                <Maximize2 className="w-3.5 h-3.5" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#1A110D]/88 via-[#1A110D]/35 to-transparent text-[#FAF6F1]">
                <p className="text-[10px] font-medium text-[#F2B5C4]">
                  {leadPhoto.japaneseTitle}
                </p>
                <h2 className="font-serif text-lg font-bold leading-snug mt-0.5">
                  {leadPhoto.title}
                </h2>
                <p className="text-[11px] text-[#E2D4C6] mt-0.5 line-clamp-2">
                  {leadPhoto.caption}
                </p>
              </div>
            </div>
          </button>
        )}

        {/* Two Side-by-Side Portrait Cards */}
        <div className="grid grid-cols-2 gap-3">
          {secondaryPhotos.map((item, offset) => {
            const idx = offset + 1;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className="text-left rounded-2xl overflow-hidden bg-[#FFFDF9] border border-[#EAE0D5] cursor-pointer flex flex-col"
                aria-label={`Perbesar foto ${item.title}`}
              >
                <div className="relative aspect-[4/5] bg-[#F3ECE3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[10px] font-medium text-[#B83B33]">
                    {item.japaneseTitle}
                  </p>
                  <h3 className="font-serif text-sm font-bold text-[#2A1D17] mt-0.5 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#645044] mt-0.5 line-clamp-2 leading-snug">
                    {item.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Closing Landscape Feature Card */}
        {closingPhoto && (
          <button
            type="button"
            onClick={() => onOpenLightbox(3)}
            className="w-full text-left rounded-2xl overflow-hidden bg-[#FFFDF9] border border-[#EAE0D5] cursor-pointer grid grid-cols-12 items-stretch"
            aria-label={`Perbesar foto ${closingPhoto.title}`}
          >
            <div className="col-span-5 aspect-square bg-[#F3ECE3] overflow-hidden">
              <img
                src={closingPhoto.image}
                alt={closingPhoto.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-7 p-3.5 flex flex-col justify-center">
              <p className="text-[10px] font-medium text-[#B83B33]">
                {closingPhoto.japaneseTitle}
              </p>
              <h3 className="font-serif text-base font-bold text-[#2A1D17] mt-0.5 leading-snug">
                {closingPhoto.title}
              </h3>
              <p className="text-[11px] text-[#645044] mt-1 leading-relaxed line-clamp-3">
                {closingPhoto.caption}
              </p>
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
