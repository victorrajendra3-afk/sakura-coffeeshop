import React, { useState } from 'react';
import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../config/siteConfig';
import { WaBrandSeal } from './JapaneseMotifs';

interface NavbarProps {
  totalCartItems: number;
  onOpenCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  totalCartItems,
  onOpenCart,
}) => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#FAF6F1]/96 md:bg-[#FAF6F1]/90 md:backdrop-blur-md border-b border-[#EAE0D4]">
      <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 text-[#2A1D17] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B83B33] rounded-lg"
        >
          <WaBrandSeal size={34} />
          <span className="font-serif text-xl font-bold tracking-tight">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        {/* Zone 2: Concise Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#544035]"
          aria-label="Navigasi utama"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#2A1D17] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#B83B33] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart Trigger & Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2A1D17] hover:bg-[#3F2C23] text-[#FAF6F1] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label={`Buka keranjang, ${totalCartItems} item`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="tabular-nums">Keranjang ({totalCartItems})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileNavOpen((o) => !o)}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#2A1D17] hover:bg-[#EFE5DA] transition-colors cursor-pointer"
            aria-label={
              mobileNavOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
            }
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileNavOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <MenuIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileNavOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Navigasi seluler"
          className="md:hidden bg-[#FAF6F1] border-b border-[#E5D7C8] px-6 py-4 space-y-2 shadow-lg animate-popup-content"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileNavOpen(false)}
              className="block py-2 text-sm font-medium text-[#3C2B22] hover:text-[#B83B33]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
