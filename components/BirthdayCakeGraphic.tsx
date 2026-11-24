'use client';

import React from 'react';

export default function BirthdayCakeGraphic() {
  return (
    <div className="relative w-56 sm:w-72 md:w-[300px] flex items-center justify-center select-none">
      {/* 1. Soft warm ambient candle glow behind flames */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 w-36 sm:w-48 h-24 bg-amber-400/25 rounded-full blur-2xl animate-pulse"
      />

      {/* 2. Soft depth shadow below cake plate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 w-48 sm:w-60 h-7 bg-black/60 rounded-full blur-xl"
      />

      {/* 3. The Birthday Cake */}
      <img
        src="/cake-custom.png"
        alt="Birthday Cake"
        loading="eager"
        className="relative z-10 w-full h-auto object-contain drop-shadow-[0_15px_35px_rgba(0,0,0,0.65)] hover:scale-105 transition-transform duration-300"
      />
    </div>
  );
}
