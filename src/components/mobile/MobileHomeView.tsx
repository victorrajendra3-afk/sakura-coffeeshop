import React from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  Coffee,
  Leaf,
  MapPin,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import {
  DrinkItem,
  HERO_BACKDROP_IMAGE,
  SIGNATURE_DRINKS,
} from '../../data/menuData';
import {
  KumoCloudAccent,
  SakuraBlossomIcon,
  SeigaihaWaveAccent,
} from '../JapaneseMotifs';
import { RotatingDrinkStage } from '../RotatingDrinkStage';

export type MobileTabId = 'home' | 'menu' | 'gallery' | 'about' | 'reserve';

interface MobileHomeViewProps {
  paused: boolean;
  onOrderDrink: (drink: DrinkItem) => void;
  onNavigateTab: (tab: MobileTabId) => void;
}

export const MobileHomeView: React.FC<MobileHomeViewProps> = ({
  paused,
  onOrderDrink,
  onNavigateTab,
}) => {
  return (
    <div className="pb-6">
      {/* Fold 1: Full-Screen Poster Hero + Uncropped Rotating Drink Stage */}
      <section className="relative min-h-[calc(100dvh-3.5rem-4.5rem)] flex flex-col justify-between overflow-hidden px-4 pt-4 pb-5">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src={HERO_BACKDROP_IMAGE}
            alt=""
            decoding="async"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6F1]/92 via-[#FAF6F1]/72 to-[#FAF6F1]" />
        </div>

        <div className="relative z-10 text-center space-y-1.5">
          <p className="text-[11px] font-medium text-[#7D5A4B] tracking-wide">
            {SITE_CONFIG.tagline}{' '}
            <span aria-hidden="true" className="mx-1 text-[#CBB5A2]">
              ·
            </span>
            {SITE_CONFIG.japaneseName}
          </p>
          <h1 className="font-serif font-bold text-[#2A1D17] leading-[1.12] tracking-tight text-[1.7rem] [text-wrap:balance]">
            More Than Coffee, It&apos;s a{' '}
            <span className="text-[#B83B33]">Japanese</span> Vibe
          </h1>
        </div>

        <div className="relative z-10 my-1">
          <RotatingDrinkStage
            drinks={SIGNATURE_DRINKS}
            paused={paused}
            compact
            onOrder={onOrderDrink}
          />
        </div>

        <div className="relative z-10 space-y-2.5 pt-2">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onNavigateTab('menu')}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#2A1D17] active:bg-[#3F2C23] text-[#FAF6F1] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Jelajahi Menu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('reserve')}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FFFDF9]/92 active:bg-[#FFFDF9] text-[#2A1D17] border border-[#CBB8A6] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#B83B33]" />
              <span>Pesan Meja</span>
            </button>
          </div>

          <p className="text-center text-[11px] text-[#6B5447]">
            Buka {SITE_CONFIG.openingHours} · {SITE_CONFIG.district}
          </p>
        </div>
      </section>

      {/* Fold 2: Pengenalan Singkat Kedai Sakura Coffee */}
      <section className="px-4 pt-3 space-y-4">
        <div className="relative rounded-2xl bg-[#FFFDF9] border border-[#EAE0D5] p-5 overflow-hidden">
          <KumoCloudAccent className="absolute -top-1 right-2 w-24 opacity-55" />
          <div className="relative z-10 space-y-2.5">
            <div className="flex items-center gap-2">
              <SakuraBlossomIcon className="w-4 h-4" />
              <span className="text-[11px] font-semibold text-[#7D6354] tracking-wide">
                Selamat Datang · いらっしゃいませ
              </span>
            </div>
            <h2 className="font-serif text-xl font-bold text-[#2A1D17] leading-snug">
              Kedai Kopi Tenang Bernuansa Kissaten Kyoto
            </h2>
            <p className="text-xs text-[#534035] leading-relaxed">
              {SITE_CONFIG.brandName} menghadirkan jeda hangat di tengah kota
              lewat racikan espresso single-origin, matcha ceremonial Uji, dan
              ruang kayu hinoki yang menenangkan.
            </p>
            <div className="pt-1 flex items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateTab('about')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B83B33] cursor-pointer"
              >
                <span>Kenali Kisah Kami</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('gallery')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5E4A3E] cursor-pointer"
              >
                <span>Lihat Galeri</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Highlight Info Strip */}
        <div className="relative rounded-2xl bg-[#F3ECE3] border border-[#E7DACB] p-4 overflow-hidden">
          <SeigaihaWaveAccent className="absolute right-0 bottom-0 w-28 opacity-40" />
          <div className="relative z-10 grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-start gap-2">
              <Coffee className="w-4 h-4 text-[#B83B33] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#2A1D17]">Kualitas Pilihan</p>
                <p className="text-[11px] text-[#6B5447]">
                  Single-origin &amp; Uji Matcha
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Leaf className="w-4 h-4 text-[#B83B33] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#2A1D17]">Ruang Hinoki</p>
                <p className="text-[11px] text-[#6B5447]">
                  Sudut tatami &amp; Wi-Fi cepat
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-[#B83B33] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#2A1D17]">Buka Tiap Hari</p>
                <p className="text-[11px] text-[#6B5447] tabular-nums">
                  {SITE_CONFIG.openingHours}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#B83B33] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#2A1D17]">Lokasi Kedai</p>
                <p className="text-[11px] text-[#6B5447]">
                  {SITE_CONFIG.district}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
