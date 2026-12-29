import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  DrinkItem,
  HERO_BACKDROP_IMAGE,
  SIGNATURE_DRINKS,
} from '../data/menuData';
import { KumoCloudAccent } from './JapaneseMotifs';
import { RotatingDrinkStage } from './RotatingDrinkStage';

interface HeroSectionProps {
  paused?: boolean;
  onOrderDrink: (drink: DrinkItem) => void;
  onOpenReservation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  paused = false,
  onOrderDrink,
  onOpenReservation,
}) => {
  return (
    <section className="relative overflow-hidden border-b border-[#EAE0D4]">
      {/* Background Japanese Scenery */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src={HERO_BACKDROP_IMAGE}
          alt=""
          decoding="async"
          className="w-full h-full object-cover object-right opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6F1] via-[#FAF6F1]/86 to-[#FAF6F1]/22" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF6F1] to-transparent" />
      </div>

      <KumoCloudAccent className="hidden lg:block absolute top-10 left-4 w-36 z-10" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Editorial Copy */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs sm:text-sm font-medium text-[#7D5A4B] tracking-wide">
              {SITE_CONFIG.tagline}{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#CBB5A2]">
                ·
              </span>
              {SITE_CONFIG.japaneseName}
            </p>

            <h1 className="font-serif font-bold text-[#2A1D17] leading-[1.08] tracking-tight text-[clamp(2.35rem,4.5vw,3.85rem)] [text-wrap:balance]">
              More Than Coffee,
              <br />
              It&apos;s a <span className="text-[#B83B33]">Japanese</span> Vibe
            </h1>

            <p className="text-base sm:text-[17px] text-[#4C3A30] leading-relaxed max-w-[46ch]">
              Nikmati secangkir kopi spesialti dengan suasana Jepang yang
              tenang, nyaman, dan penuh inspirasi. Putar etalase minuman kami
              untuk menemukan racikan favorit Anda hari ini.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2A1D17] hover:bg-[#3F2C23] text-[#FAF6F1] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <span>Lihat Menu</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFFDF9]/85 hover:bg-[#FFFDF9] text-[#2A1D17] border border-[#CBB8A6] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#B83B33]" />
                <span>Reservasi Sekarang</span>
              </button>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#6B5447]">
              <span>Buka {SITE_CONFIG.openingHours}</span>
              <span aria-hidden="true">·</span>
              <span>Uji Ceremonial Matcha</span>
              <span aria-hidden="true">·</span>
              <span>{SITE_CONFIG.district}</span>
            </div>
          </div>

          {/* Right Focal Anchor: Interactive 3D Rotating Drink Turntable */}
          <div className="lg:col-span-6">
            <RotatingDrinkStage
              drinks={SIGNATURE_DRINKS}
              paused={paused}
              onOrder={onOrderDrink}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
