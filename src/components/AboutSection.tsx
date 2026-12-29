import React, { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG, STORY_TABS, StoryTabId } from '../config/siteConfig';
import { CAFE_INTERIOR_IMAGE } from '../data/menuData';
import { SakuraBlossomIcon } from './JapaneseMotifs';

interface AboutSectionProps {
  onOpenReservation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenReservation,
}) => {
  const [activeStoryTab, setActiveStoryTab] = useState<StoryTabId>('wa');
  const activeStory =
    STORY_TABS.find((t) => t.id === activeStoryTab) ?? STORY_TABS[0];

  return (
    <section
      id="tentang"
      className="pt-16 lg:pt-20 pb-8 lg:pb-10 scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-2.5">
                <SakuraBlossomIcon className="w-5 h-5" />
                <span className="text-xs font-semibold text-[#7D6354] tracking-wide">
                  Tentang Kami · {SITE_CONFIG.japaneseName}
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2A1D17] mt-2 [text-wrap:balance]">
                {SITE_CONFIG.brandName} — Ruang Teduh Bergaya Kissaten Kyoto
              </h2>

              <div
                className="mt-6 flex items-center gap-1 p-1 rounded-xl bg-[#EFE6DC] w-fit"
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
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeStoryTab === tab.id
                        ? 'bg-[#FFFDF9] text-[#2A1D17] shadow-xs'
                        : 'text-[#6A5346] hover:text-[#2A1D17]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 space-y-3" role="tabpanel">
                <h3 className="font-serif text-xl font-semibold text-[#2A1D17]">
                  {activeStory.heading}
                </h3>
                <p className="text-[15px] text-[#534035] leading-relaxed">
                  {activeStory.body}
                </p>
                <p className="text-xs text-[#7D6354] pt-1">
                  {activeStory.detail}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E7DACB] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#5E4A3E]">
                <MapPin className="w-4 h-4 text-[#B83B33] shrink-0" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2A1D17] hover:bg-[#3F2C23] text-[#FAF6F1] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Pesan Meja</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] rounded-2xl overflow-hidden bg-[#E9DDD0] border border-[#E4D6C8]">
              <img
                src={CAFE_INTERIOR_IMAGE}
                alt="Interior kedai Sakura Coffee dengan kayu hinoki, pintu shoji, dan lentera hangat"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#1E1410]/80 via-[#1E1410]/35 to-transparent text-[#FAF6F1]">
                <p className="font-serif text-base font-semibold">
                  Ruang Tenang Hinoki &amp; Lentera Washi
                </p>
                <p className="text-xs text-[#E7D8C9] mt-0.5">
                  Dirancang untuk menikmati kopi tanpa tergesa
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
