import React from 'react';
import { Flower2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { WaBrandSeal } from './JapaneseMotifs';

interface FooterProps {
  sakuraEnabled: boolean;
  onToggleSakura: () => void;
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  sakuraEnabled,
  onToggleSakura,
  onOpenReservation,
}) => {
  return (
    <footer className="bg-[#2A1D17] text-[#E6D9CB] border-t border-[#3D2C24]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <WaBrandSeal size={38} variant="light" />
          <div>
            <p className="font-serif text-lg font-bold text-[#FAF6F1] leading-tight">
              {SITE_CONFIG.brandName}
            </p>
            <p className="text-xs text-[#C7B6A6]">
              {SITE_CONFIG.japaneseName} · {SITE_CONFIG.shortAddress}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#D5C5B6]">
          <a href="#home" className="hover:text-[#FAF6F1] transition-colors">
            Home
          </a>
          <a href="#menu" className="hover:text-[#FAF6F1] transition-colors">
            Menu
          </a>
          <a href="#tentang" className="hover:text-[#FAF6F1] transition-colors">
            Tentang
          </a>
          <a href="#galeri" className="hover:text-[#FAF6F1] transition-colors">
            Galeri
          </a>
          <button
            type="button"
            onClick={onOpenReservation}
            className="hover:text-[#FAF6F1] transition-colors cursor-pointer"
          >
            Reservasi
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <button
            type="button"
            onClick={onToggleSakura}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3A2921] hover:bg-[#49342A] text-[#F5E8DC] transition-colors cursor-pointer"
            aria-pressed={sakuraEnabled}
          >
            <Flower2 className="w-3.5 h-3.5 text-[#F2B5C4]" />
            <span>Kelopak Sakura: {sakuraEnabled ? 'Aktif' : 'Jeda'}</span>
          </button>
          <span className="text-[#9E8B7C]">
            © {new Date().getFullYear()} {SITE_CONFIG.brandName}
          </span>
        </div>
      </div>
    </footer>
  );
};
