import React from 'react';
import { Clock, Coffee, Leaf, Users } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { SeigaihaWaveAccent } from './JapaneseMotifs';

export const ValuePillars: React.FC = () => {
  return (
    <section className="relative py-6 overflow-hidden" aria-label="Keunggulan Sakura Coffee">
      <SeigaihaWaveAccent className="hidden lg:block absolute left-0 bottom-0 w-44" />
      <SeigaihaWaveAccent className="hidden lg:block absolute right-0 bottom-0 w-44 scale-x-[-1]" />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="rounded-2xl bg-[#F3ECE3] border border-[#E7DACB] px-6 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#DECDBE]">
          <div className="flex items-start gap-3.5 lg:px-6 first:lg:pl-2">
            <Coffee className="w-5 h-5 text-[#2A1D17] mt-0.5 shrink-0" />
            <div>
              <h3 className="font-sans text-sm font-bold text-[#2A1D17]">
                Kualitas Premium
              </h3>
              <p className="text-xs text-[#6B5447] mt-0.5">
                Kopi single-origin &amp; matcha Uji pilihan
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 lg:px-6">
            <Leaf className="w-5 h-5 text-[#2A1D17] mt-0.5 shrink-0" />
            <div>
              <h3 className="font-sans text-sm font-bold text-[#2A1D17]">
                Suasana Jepang
              </h3>
              <p className="text-xs text-[#6B5447] mt-0.5">
                Interior kayu hinoki yang tenang &amp; hangat
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 lg:px-6">
            <Users className="w-5 h-5 text-[#2A1D17] mt-0.5 shrink-0" />
            <div>
              <h3 className="font-sans text-sm font-bold text-[#2A1D17]">
                Cocok untuk Semua
              </h3>
              <p className="text-xs text-[#6B5447] mt-0.5">
                Bersantai, bekerja fokus, atau berkumpul
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 lg:px-6 last:lg:pr-2">
            <Clock className="w-5 h-5 text-[#2A1D17] mt-0.5 shrink-0" />
            <div>
              <h3 className="font-sans text-sm font-bold text-[#2A1D17]">
                Buka Setiap Hari
              </h3>
              <p className="text-xs text-[#6B5447] mt-0.5 tabular-nums">
                {SITE_CONFIG.openingHours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
