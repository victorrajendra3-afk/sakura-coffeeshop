import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS, HERO_BACKDROP_IMAGE } from '../data/menuData';
import { SakuraBlossomIcon } from './JapaneseMotifs';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
  onOpenReservation: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  onOpenLightbox,
  onOpenReservation,
}) => {
  return (
    <section className="pt-8 lg:pt-10 pb-16 lg:pb-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div
          id="galeri"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch scroll-mt-20"
        >
          {/* Left: Gallery Card Grid */}
          <div className="lg:col-span-7 rounded-2xl bg-[#FFFDF9] border border-[#EAE0D5] p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2">
                <SakuraBlossomIcon className="w-5 h-5" />
                <h2 className="font-serif text-2xl font-bold text-[#2A1D17]">
                  Gallery
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(0)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5E4A3E] hover:text-[#B83B33] transition-colors cursor-pointer"
              >
                <span>Lihat Semua</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(idx)}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#F3ECE3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B33] cursor-pointer"
                  aria-label={`Perbesar foto ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1410]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-2.5 text-left">
                    <span className="text-[11px] font-medium text-[#FAF6F1] leading-tight">
                      {item.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Reservation Banner */}
          <div
            id="reservasi"
            className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#2A1D17] text-[#FAF6F1] p-7 flex flex-col justify-between min-h-[220px] scroll-mt-20"
          >
            <img
              src={HERO_BACKDROP_IMAGE}
              alt=""
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-right opacity-45"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#221611]/95 via-[#221611]/82 to-[#221611]/45"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <p className="text-xs text-[#F2B5C4] font-medium">
                Reservasi Meja · お席のご予約
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug mt-1.5 [text-wrap:balance]">
                Let&apos;s Enjoy Your Coffee Time
              </h2>
              <p className="text-sm text-[#E2D4C6] mt-2 max-w-xs leading-relaxed">
                Kunjungi kedai kami atau pesan meja favorit Anda sekarang
                sebelum kehabisan sudut tatami.
              </p>
            </div>

            <div className="relative z-10 mt-6">
              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF6F1] hover:bg-[#F2E7DA] text-[#2A1D17] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Reservasi Sekarang</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
