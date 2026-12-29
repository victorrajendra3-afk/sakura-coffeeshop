import React, { useCallback, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Coffee,
  Flower2,
  Home,
  Images,
  ShoppingBag,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { DrinkItem, PairingItem } from '../../data/menuData';
import { WaBrandSeal } from '../JapaneseMotifs';
import { MobileAboutView } from './MobileAboutView';
import { MobileGalleryView } from './MobileGalleryView';
import { MobileHomeView, MobileTabId } from './MobileHomeView';
import { MobileMenuView } from './MobileMenuView';
import { MobileReserveView } from './MobileReserveView';

interface MobileAppShellProps {
  totalCartItems: number;
  sakuraEnabled: boolean;
  hasActiveOverlay: boolean;
  onToggleSakura: () => void;
  onOpenCart: () => void;
  onOrderDrink: (drink: DrinkItem) => void;
  onAddPairing: (pairing: PairingItem) => void;
  onOpenLightbox: (index: number) => void;
}

const BOTTOM_TABS: readonly {
  id: MobileTabId;
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Beranda', Icon: Home },
  { id: 'menu', label: 'Menu', Icon: Coffee },
  { id: 'gallery', label: 'Galeri', Icon: Images },
  { id: 'about', label: 'Tentang', Icon: BookOpen },
  { id: 'reserve', label: 'Reservasi', Icon: Calendar },
];

export const MobileAppShell: React.FC<MobileAppShellProps> = ({
  totalCartItems,
  sakuraEnabled,
  hasActiveOverlay,
  onToggleSakura,
  onOpenCart,
  onOrderDrink,
  onAddPairing,
  onOpenLightbox,
}) => {
  const [activeTab, setActiveTab] = useState<MobileTabId>('home');

  const handleSelectTab = useCallback((tab: MobileTabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#FAF6F1] text-[#2A1D17]">
      {/* Compact Sticky Mobile App Header */}
      <header className="sticky top-0 z-30 h-14 bg-[#FAF6F1]/96 border-b border-[#EAE0D4] px-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => handleSelectTab('home')}
          className="inline-flex items-center gap-2 text-[#2A1D17] whitespace-nowrap shrink-0 cursor-pointer"
          aria-label="Kembali ke beranda Sakura Coffee"
        >
          <WaBrandSeal size={30} />
          <span className="font-serif text-lg font-bold tracking-tight">
            {SITE_CONFIG.brandName}
          </span>
        </button>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSakura}
            className={`w-9 h-9 inline-flex items-center justify-center rounded-full border transition-colors cursor-pointer ${
              sakuraEnabled
                ? 'bg-[#FCECEF] border-[#F0C6D2] text-[#B83B33]'
                : 'bg-[#F3ECE3] border-[#E4D6C8] text-[#8A7162]'
            }`}
            aria-pressed={sakuraEnabled}
            aria-label={
              sakuraEnabled
                ? 'Jeda animasi kelopak sakura'
                : 'Aktifkan animasi kelopak sakura'
            }
          >
            <Flower2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2A1D17] active:bg-[#3F2C23] text-[#FAF6F1] text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
            aria-label={`Buka keranjang, ${totalCartItems} item`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="tabular-nums">{totalCartItems}</span>
          </button>
        </div>
      </header>

      {/* Active Mobile Page Content */}
      <main className="flex-1 pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
        {activeTab === 'home' && (
          <MobileHomeView
            paused={hasActiveOverlay}
            onOrderDrink={onOrderDrink}
            onNavigateTab={handleSelectTab}
          />
        )}
        {activeTab === 'menu' && (
          <MobileMenuView
            paused={hasActiveOverlay}
            onOrderDrink={onOrderDrink}
            onAddPairing={onAddPairing}
          />
        )}
        {activeTab === 'gallery' && (
          <MobileGalleryView
            onOpenLightbox={onOpenLightbox}
            onNavigateTab={handleSelectTab}
          />
        )}
        {activeTab === 'about' && (
          <MobileAboutView onNavigateTab={handleSelectTab} />
        )}
        {activeTab === 'reserve' && <MobileReserveView />}
      </main>

      {/* Fixed 5-Tab Thumb-Friendly Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi aplikasi seluler"
        className="fixed bottom-0 inset-x-0 z-30 bg-[#FAF6F1]/98 border-t border-[#E5D7C8] shadow-[0_-6px_22px_rgba(42,29,23,0.06)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-5 h-[68px] px-1">
          {BOTTOM_TABS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className="flex flex-col items-center justify-center gap-1 min-w-0 cursor-pointer focus-visible:outline-none"
              >
                <span
                  className={`inline-flex items-center justify-center w-10 h-6.5 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#2A1D17] text-[#FAF6F1]'
                      : 'text-[#6A5346]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span
                  className={`text-[10px] leading-none tracking-tight truncate max-w-full px-0.5 transition-colors ${
                    isActive
                      ? 'font-bold text-[#2A1D17]'
                      : 'font-medium text-[#7B6253]'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
