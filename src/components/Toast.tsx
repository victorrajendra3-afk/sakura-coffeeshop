import React, { useEffect, useState } from 'react';
import { useAnimatedPresence } from '../hooks/useAnimatedPresence';

interface ToastProps {
  message: string | null;
  onViewCart: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onViewCart }) => {
  const [displayMessage, setDisplayMessage] = useState<string | null>(message);
  const { rendered, visible } = useAnimatedPresence(Boolean(message), 200);

  useEffect(() => {
    if (message) {
      setDisplayMessage(message);
    }
  }, [message]);

  if (!rendered || !displayMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] md:bottom-5 left-4 right-4 md:left-auto md:right-5 z-50 flex items-center justify-between md:justify-start gap-3 px-4 py-3 rounded-xl bg-[#2A1D17] text-[#FAF6F1] text-sm shadow-xl border border-[#49342A] transition-[transform,opacity] ${
        visible
          ? 'duration-260 ease-[cubic-bezier(0.22,1,0.36,1)] translate-y-0 scale-100 opacity-100'
          : 'duration-180 ease-in translate-y-3 scale-[0.96] opacity-0 pointer-events-none'
      }`}
    >
      <span>{displayMessage}</span>
      <button
        type="button"
        onClick={onViewCart}
        className="text-xs font-semibold text-[#F2B5C4] hover:underline whitespace-nowrap cursor-pointer"
      >
        Lihat Keranjang
      </button>
    </div>
  );
};
