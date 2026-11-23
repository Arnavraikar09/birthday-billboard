'use client';

import React from 'react';

export default function BirthdayCakeGraphic() {
  return (
    <div className="relative w-64 sm:w-80 h-64 sm:h-80 flex items-center justify-center">
      {/* Soft warm shadow below plate */}
      <div className="absolute bottom-6 w-48 h-8 bg-black/60 rounded-full blur-xl pointer-events-none" />

      <svg
        viewBox="0 0 240 240"
        className="w-full h-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.5)] select-none"
      >
        {/* Candle 1 (Left) */}
        <rect x="76" y="58" width="8" height="34" rx="3" fill="#67e8f9" />
        <line x1="76" y1="68" x2="84" y2="68" stroke="#06b6d4" strokeWidth="2" />
        <line x1="76" y1="78" x2="84" y2="78" stroke="#06b6d4" strokeWidth="2" />
        {/* Candle 1 Flame */}
        <ellipse cx="80" cy="46" rx="5.5" ry="10" fill="#facc15" className="animate-candle" />
        <ellipse cx="80" cy="48" rx="3" ry="5.5" fill="#f97316" />

        {/* Candle 2 (Center - slightly taller) */}
        <rect x="116" y="48" width="8" height="44" rx="3" fill="#67e8f9" />
        <line x1="116" y1="60" x2="124" y2="60" stroke="#06b6d4" strokeWidth="2" />
        <line x1="116" y1="72" x2="124" y2="72" stroke="#06b6d4" strokeWidth="2" />
        {/* Candle 2 Flame */}
        <ellipse cx="120" cy="35" rx="6" ry="11" fill="#facc15" className="animate-candle" />
        <ellipse cx="120" cy="37" rx="3.5" ry="6" fill="#f97316" />

        {/* Candle 3 (Right) */}
        <rect x="156" y="58" width="8" height="34" rx="3" fill="#67e8f9" />
        <line x1="156" y1="68" x2="164" y2="68" stroke="#06b6d4" strokeWidth="2" />
        <line x1="156" y1="78" x2="164" y2="78" stroke="#06b6d4" strokeWidth="2" />
        {/* Candle 3 Flame */}
        <ellipse cx="160" cy="46" rx="5.5" ry="10" fill="#facc15" className="animate-candle" />
        <ellipse cx="160" cy="48" rx="3" ry="5.5" fill="#f97316" />

        {/* CAKE BODY TOP FROSTING (Cream vanilla) */}
        {/* Top Ellipse Cap */}
        <ellipse cx="120" cy="98" rx="72" ry="14" fill="#fef08a" />
        <ellipse cx="120" cy="98" rx="68" ry="12" fill="#fffbeb" />

        {/* Cream Top Layer with dripping scalloped frosting */}
        <path
          d="M 48 98 
             L 48 122 
             Q 60 138 72 122 
             Q 84 142 96 122 
             Q 108 144 120 122 
             Q 132 142 144 122 
             Q 156 140 168 122 
             Q 180 136 192 122 
             L 192 98 
             Z"
          fill="#fffbeb"
        />

        {/* MIDDLE JAM FILLING LAYER (Strawberry / Coral Pink) */}
        <path
          d="M 48 126 
             L 48 138 
             C 48 138, 120 148, 192 138 
             L 192 126 
             C 192 126, 120 136, 48 126 Z"
          fill="#f43f5e"
        />

        {/* LOWER SPONGE CAKE BASE (Warm Peach / Golden Sponge) */}
        <path
          d="M 48 138 
             L 48 174 
             C 48 190, 192 190, 192 174 
             L 192 138 
             C 192 150, 48 150, 48 138 Z"
          fill="#fbcfe8"
        />

        {/* Cake Base 3D Highlight & Depth */}
        <path
          d="M 48 160 
             L 48 174 
             C 48 190, 192 190, 192 174 
             L 192 160 
             C 192 175, 48 175, 48 160 Z"
          fill="#f472b6"
          opacity="0.6"
        />

        {/* DECORATIVE SUGAR SPRINKLES ON FROSTING */}
        <circle cx="68" cy="110" r="3" fill="#38bdf8" />
        <circle cx="94" cy="116" r="3" fill="#f43f5e" />
        <circle cx="120" cy="112" r="3.5" fill="#a855f7" />
        <circle cx="146" cy="118" r="3" fill="#22c55e" />
        <circle cx="172" cy="110" r="3" fill="#facc15" />

        <circle cx="82" cy="154" r="3" fill="#38bdf8" />
        <circle cx="106" cy="162" r="3" fill="#facc15" />
        <circle cx="134" cy="156" r="3.5" fill="#ffffff" />
        <circle cx="160" cy="164" r="3" fill="#38bdf8" />

        {/* CERAMIC CAKE STAND / PEDESTAL */}
        <ellipse cx="120" cy="180" rx="86" ry="12" fill="#e2e8f0" />
        <ellipse cx="120" cy="182" rx="74" ry="9" fill="#cbd5e1" opacity="0.8" />
        <path d="M 98 186 L 90 202 L 150 202 L 142 186 Z" fill="#94a3b8" opacity="0.6" />
        <ellipse cx="120" cy="202" rx="36" ry="6" fill="#64748b" opacity="0.7" />
      </svg>
    </div>
  );
}
