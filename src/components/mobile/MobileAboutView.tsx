import React, { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Coffee,
  Leaf,
  MapPin,
  Users,
} from 'lucide-react';
import { SITE_CONFIG, STORY_TABS, StoryTabId } from '../../config/siteConfig';
import { CAFE_INTERIOR_IMAGE } from '../../data/menuData';
import { KumoCloudAccent, SeigaihaWaveAccent } from '../JapaneseMotifs';
import { MobileTabId } from './MobileHomeView';

interface MobileAboutViewProps {
  onNavigateTab: (tab: MobileTabId) => void;
}

export const MobileAboutView: React.FC<MobileAboutViewProps> = ({
  onNavigateTab,
}) => {
  const [activeStoryTab, setActiveStoryTab] = useState<StoryTabId>('wa');
  const activeStory =
    STORY_TABS.find((t) => t.id === activeStoryTab) ?? STORY_TABS[0];

  return (
    <div className="px-4 pt-4 pb-6 space-y-5">
      {/* Kyoto Kissaten Magazine Hero Cover */}
      <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-[#E9DDD0] border border-[#E4D6C8] shadow-xs">
        <img
          src={CAFE_INTERIOR_IMAGE}
          alt="Interior kedai Sakura Coffee dengan kayu hinoki, pintu shoji, dan lentera hangat"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1410]/85 via-[#1E1410]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-[#FAF6F1]">
          <p className="text-[11px] font-medium text-[#F2B5C4] tracking-wide">
            物語 · Tentang {SITE_CONFIG.brandName}
          </p>
          <h1 className="font-serif text-2xl font-bold leading-snug mt-1">
            Ruang Teduh Bergaya Kissaten Kyoto
          </h1>
        </div>
      </div>

      {/* Editorial Story Tabs Card */}
      <div className="relative rounded-2xl bg-[#FFFDF9] border border-[#EAE0D5] p-5 overflow-hidden">
        <KumoCloudAccent className="absolute -top-1 right-2 w-24 opacity-50" />

        <div
          className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EFE6DC] relative z-10"
          role="tablist"
          aria-label="Cerita Sakura Coffee"
        >
          {STORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeStoryTab === tab.id}
              onClick={() => setActiveStoryTab(tab.id)}
              className={`py-2 px-2 text-[11px] font-semibold rounded-lg transition-colors truncate cursor-pointer ${
                activeStoryTab === tab.id
                  ? 'bg-[#FFFDF9] text-[#2A1D17] shadow-xs'
                  : 'text-[#6A5346]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-2.5 relative z-10" role="tabpanel">
          <h2 className="font-serif text-xl font-bold text-[#2A1D17] leading-snug">
            {activeStory.heading}
          </h2>
          <p className="text-sm text-[#534035] leading-relaxed">
            {activeStory.body}
          </p>
          <p className="text-xs text-[#7D6354] pt-2 border-t border-[#F0E7DD]">
            {activeStory.detail}
          </p>
        </div>
      </div>

      {/* 2x2 Value Pillars Strip */}
      <div className="relative rounded-2xl bg-[#F3ECE3] border border-[#E7DACB] p-4 overflow-hidden">
        <SeigaihaWaveAccent className="absolute right-0 bottom-0 w-32 opacity-40" />
        <div className="relative z-10 grid grid-cols-2 gap-3.5">
          <div className="space-y-1">
            <Coffee className="w-4 h-4 text-[#B83B33]" />
            <h3 className="font-sans text-xs font-bold text-[#2A1D17]">
              Kualitas Premium
            </h3>
            <p className="text-[11px] text-[#6B5447] leading-snug">
              Single-origin &amp; matcha Uji ceremonial
            </p>
          </div>
          <div className="space-y-1">
            <Leaf className="w-4 h-4 text-[#B83B33]" />
            <h3 className="font-sans text-xs font-bold text-[#2A1D17]">
              Suasana Jepang
            </h3>
            <p className="text-[11px] text-[#6B5447] leading-snug">
              Kayu hinoki &amp; cahaya shoji hangat
            </p>
          </div>
          <div className="space-y-1">
            <Users className="w-4 h-4 text-[#B83B33]" />
            <h3 className="font-sans text-xs font-bold text-[#2A1D17]">
              Nyaman untuk Semua
            </h3>
            <p className="text-[11px] text-[#6B5447] leading-snug">
              Santai, kerja fokus, atau berkumpul
            </p>
          </div>
          <div className="space-y-1">
            <Clock className="w-4 h-4 text-[#B83B33]" />
            <h3 className="font-sans text-xs font-bold text-[#2A1D17]">
              Buka Setiap Hari
            </h3>
            <p className="text-[11px] text-[#6B5447] tabular-nums">
              {SITE_CONFIG.openingHours}
            </p>
          </div>
        </div>
      </div>

      {/* Location & Visit Card */}
      <div className="rounded-2xl bg-[#2A1D17] text-[#FAF6F1] p-5 space-y-3.5">
        <div className="flex items-start gap-2.5">
          <MapPin className="w-4 h-4 text-[#F2B5C4] mt-0.5 shrink-0" />
          <div>
            <p className="font-serif text-base font-bold">
              Kunjungi {SITE_CONFIG.brandName}
            </p>
            <p className="text-xs text-[#D6C6B8] mt-0.5">
              {SITE_CONFIG.address}
            </p>
            <p className="text-[11px] text-[#B9A493] mt-0.5 tabular-nums">
              Buka setiap hari · {SITE_CONFIG.openingHours}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onNavigateTab('gallery')}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#3D2B22] text-[#FAF6F1] text-xs font-semibold cursor-pointer"
          >
            <span>Lihat Galeri</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('reserve')}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#FAF6F1] text-[#2A1D17] text-xs font-bold cursor-pointer"
          >
            <span>Pesan Meja</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
