import React from 'react';

interface ToastProps {
  message: string | null;
  onViewCart: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onViewCart }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] md:bottom-5 left-4 right-4 md:left-auto md:right-5 z-50 flex items-center justify-between md:justify-start gap-3 px-4 py-3 rounded-xl bg-[#2A1D17] text-[#FAF6F1] text-sm shadow-xl border border-[#49342A]"
    >
      <span>{message}</span>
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
