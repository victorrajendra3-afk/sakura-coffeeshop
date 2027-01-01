import { useCallback, useEffect, useMemo, useState } from 'react';
import { SITE_CONFIG } from './config/siteConfig';
import {
  CartCustomization,
  CartItem,
  DrinkItem,
  GALLERY_ITEMS,
  PairingItem,
} from './data/menuData';
import { useIsMobileViewport } from './hooks/useIsMobileViewport';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { DrinkModal } from './components/DrinkModal';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { MobileAppShell } from './components/mobile/MobileAppShell';
import { Navbar } from './components/Navbar';
import { ReservationModal } from './components/ReservationModal';
import { SakuraPetals } from './components/SakuraPetals';
import { Toast } from './components/Toast';
import { ValuePillars } from './components/ValuePillars';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(SITE_CONFIG.cartStorageKey);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const isMobileViewport = useIsMobileViewport();
  const [customizingDrink, setCustomizingDrink] = useState<DrinkItem | null>(
    null
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [reservationOpen, setReservationOpen] = useState(false);
  const [sakuraEnabled, setSakuraEnabled] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SITE_CONFIG.cartStorageKey, JSON.stringify(cart));
    } catch {
      // abaikan error kuota penyimpanan browser
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddCustomizedDrink = useCallback(
    (
      drink: DrinkItem,
      quantity: number,
      customization: CartCustomization,
      unitPrice: number
    ) => {
      const sortedExtras = [...customization.extras].sort();
      const cartKey = `${drink.id}-${customization.size}-${customization.ice}-${customization.sugar}-${sortedExtras.join('|')}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.cartKey === cartKey);
        if (existing) {
          return prev.map((item) =>
            item.cartKey === cartKey
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            cartKey,
            id: drink.id,
            name: drink.name,
            japaneseName: drink.japaneseName,
            unitPrice,
            quantity,
            image: drink.image,
            customization: {
              ...customization,
              extras: sortedExtras,
            },
          },
        ];
      });
      setToastMessage(`${drink.name} ditambahkan ke keranjang`);
    },
    []
  );

  const handleAddPairing = useCallback((pairing: PairingItem) => {
    const cartKey = `pairing-${pairing.id}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: pairing.id,
          name: pairing.name,
          japaneseName: pairing.japaneseName,
          unitPrice: pairing.price,
          quantity: 1,
        },
      ];
    });
    setToastMessage(`${pairing.name} ditambahkan ke keranjang`);
  }, []);

  const handleUpdateQty = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => setCart([]), []);

  const hasActiveOverlay =
    Boolean(customizingDrink) ||
    cartOpen ||
    reservationOpen ||
    lightboxIndex !== null;

  // Kunci scroll halaman latar saat pop-up/drawer terbuka agar layar tidak bergeser-geser
  useEffect(() => {
    if (!hasActiveOverlay) return;
    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [hasActiveOverlay]);

  return (
    <div
      id="home"
      className="min-h-screen bg-[#FAF6F1] text-[#2A1D17] relative overflow-x-clip"
    >
      <SakuraPetals enabled={sakuraEnabled} paused={hasActiveOverlay} />

      {isMobileViewport ? (
        <MobileAppShell
          totalCartItems={totalCartItems}
          sakuraEnabled={sakuraEnabled}
          hasActiveOverlay={hasActiveOverlay}
          onToggleSakura={() => setSakuraEnabled((s) => !s)}
          onOpenCart={() => setCartOpen(true)}
          onOrderDrink={setCustomizingDrink}
          onAddPairing={handleAddPairing}
          onOpenLightbox={setLightboxIndex}
        />
      ) : (
        <>
          <Navbar
            totalCartItems={totalCartItems}
            onOpenCart={() => setCartOpen(true)}
          />

          <main>
            <HeroSection
              paused={hasActiveOverlay}
              onOrderDrink={setCustomizingDrink}
              onOpenReservation={() => setReservationOpen(true)}
            />

            <MenuSection
              paused={hasActiveOverlay}
              onOrderDrink={setCustomizingDrink}
              onAddPairing={handleAddPairing}
            />

            <ValuePillars />

            <AboutSection onOpenReservation={() => setReservationOpen(true)} />

            <GallerySection
              onOpenLightbox={setLightboxIndex}
              onOpenReservation={() => setReservationOpen(true)}
            />
          </main>

          <Footer
            sakuraEnabled={sakuraEnabled}
            onToggleSakura={() => setSakuraEnabled((s) => !s)}
            onOpenReservation={() => setReservationOpen(true)}
          />
        </>
      )}

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onOrderDrink={setCustomizingDrink}
        onOpenReservation={() => setReservationOpen(true)}
      />

      <Toast
        message={toastMessage}
        onViewCart={() => {
          setToastMessage(null);
          setCartOpen(true);
        }}
      />

      <DrinkModal
        drink={customizingDrink}
        onClose={() => setCustomizingDrink(null)}
        onAddToCart={handleAddCustomizedDrink}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ReservationModal
        open={reservationOpen}
        onClose={() => setReservationOpen(false)}
      />
    </div>
  );
}
