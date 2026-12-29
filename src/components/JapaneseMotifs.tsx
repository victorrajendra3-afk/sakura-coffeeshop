import React from 'react';

export function WaBrandSeal({
  size = 38,
  variant = 'dark',
  className = '',
}: {
  size?: number;
  variant?: 'dark' | 'light';
  className?: string;
}) {
  const tone =
    variant === 'light'
      ? 'bg-[#FAF6F1] text-[#2A1D17]'
      : 'bg-[#2A1D17] text-[#FAF6F1]';
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-serif font-semibold select-none shrink-0 ${tone} ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.5) }}
      aria-hidden="true"
    >
      和
    </span>
  );
}

export function SakuraBlossomIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g fill="#B83B33">
        <path d="M16 3C13.8 5.2 13.5 9.2 16 12.6C18.5 9.2 18.2 5.2 16 3Z" />
        <path
          d="M16 3C13.8 5.2 13.5 9.2 16 12.6C18.5 9.2 18.2 5.2 16 3Z"
          transform="rotate(72 16 16)"
        />
        <path
          d="M16 3C13.8 5.2 13.5 9.2 16 12.6C18.5 9.2 18.2 5.2 16 3Z"
          transform="rotate(144 16 16)"
        />
        <path
          d="M16 3C13.8 5.2 13.5 9.2 16 12.6C18.5 9.2 18.2 5.2 16 3Z"
          transform="rotate(216 16 16)"
        />
        <path
          d="M16 3C13.8 5.2 13.5 9.2 16 12.6C18.5 9.2 18.2 5.2 16 3Z"
          transform="rotate(288 16 16)"
        />
      </g>
      <circle cx="16" cy="16" r="2.2" fill="#FAF6F1" />
    </svg>
  );
}

export function SeigaihaWaveAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 72"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {[0, 60, 120].map((cx) => (
        <g key={cx} stroke="#D9C5B2" strokeWidth="1.2" opacity="0.65">
          <path d={`M ${cx} 72 A 30 30 0 0 1 ${cx + 60} 72`} />
          <path d={`M ${cx + 8} 72 A 22 22 0 0 1 ${cx + 52} 72`} />
          <path d={`M ${cx + 16} 72 A 14 14 0 0 1 ${cx + 44} 72`} />
        </g>
      ))}
      {[30, 90].map((cx) => (
        <g key={`top-${cx}`} stroke="#D9C5B2" strokeWidth="1.2" opacity="0.55">
          <path d={`M ${cx} 44 A 30 30 0 0 1 ${cx + 60} 44`} />
          <path d={`M ${cx + 8} 44 A 22 22 0 0 1 ${cx + 52} 44`} />
          <path d={`M ${cx + 16} 44 A 14 14 0 0 1 ${cx + 44} 44`} />
        </g>
      ))}
    </svg>
  );
}

export function KumoCloudAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 150 54"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 16H64C72 16 76 11 76 7C76 3 72 1 67 1H42C36 1 33 5 33 9M24 31H116C127 31 134 25 134 19C134 13 127 9 118 9H96M4 46H92C100 46 105 42 105 38C105 34 100 31 93 31"
        stroke="#D8C2AE"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}
