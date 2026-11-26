'use client';

import React from 'react';

export default function MemeticStickers() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-15 select-none">
      {/* 1. TOP CENTER: PEPE WITH BIRTHDAY HAT & HORN (Exact from Reference Screenshot) */}
      <div className="absolute top-6 sm:top-10 left-[22%] sm:left-[26%] w-16 sm:w-24 animate-bob transform-gpu will-change-transform drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
        <img
          src="/memes/pepe-peepo.webp"
          alt="Party Pepe"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* 2. TOP LEFT: SCREAMING FISH / POGCHAMP (Exact from Reference Screenshot) */}
      <div className="absolute top-8 sm:top-12 left-[8%] sm:left-[11%] w-16 sm:w-24 animate-bob transform-gpu will-change-transform drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]" style={{ animationDelay: '-1.5s' }}>
        <img
          src="/memes/pog-pogchamp.webp"
          alt="Screaming Fish"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* 3. TOP RIGHT: SITTING CAT WITH PARTY ACCENT (Exact from Reference Screenshot) */}
      <div className="absolute top-10 sm:top-14 right-[6%] sm:right-[11%] w-14 sm:w-20 animate-bob transform-gpu will-change-transform drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] hidden sm:block" style={{ animationDelay: '-0.8s' }}>
        <img
          src="/memes/maxwell-cat.webp"
          alt="Cat Meme"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* 4. LOWER LEFT: DANCING DOG / RUNNING MEME (Exact from Reference Screenshot) */}
      <div className="absolute bottom-28 sm:bottom-32 left-[6%] sm:left-[9%] w-16 sm:w-22 animate-bob transform-gpu will-change-transform drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]" style={{ animationDelay: '-2.2s' }}>
        <img
          src="/memes/dog-dance.webp"
          alt="Dancing Meme"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* 5. BOTTOM RIGHT: PARTY CELEBRATION MEME */}
      <div className="absolute bottom-24 sm:bottom-28 right-[4%] sm:right-[7%] w-12 sm:w-16 animate-bob transform-gpu will-change-transform drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] hidden md:block" style={{ animationDelay: '-1.2s' }}>
        <img
          src="/memes/pepo-party-celebrate.webp"
          alt="Party Celebrate"
          decoding="async"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* 6. FLOATING DRIFTING MEME: Crosses screen slowly in the background */}
      <div className="absolute top-4 w-14 sm:w-16 opacity-70 animate-cross-left transform-gpu will-change-transform hidden lg:block" style={{ animationDuration: '32s' }}>
        <div className="animate-bob transform-gpu will-change-transform">
          <img
            src="/memes/happy-birthday-hbd.webp"
            alt="Happy Birthday Meme"
            decoding="async"
            className="w-full h-auto object-contain -scale-x-100"
          />
        </div>
      </div>

      {/* 7. FLOATING COLORFUL BALLOONS (Yellow, Pink, Green, Sky Blue, Purple) */}
      {/* Green Balloon (Top Left) */}
      <div className="absolute top-16 left-[16%] sm:left-[19%] animate-balloon-bob transform-gpu will-change-transform">
        <svg width="44" height="74" viewBox="0 0 58 96" fill="none" className="drop-shadow-lg">
          <ellipse cx="29" cy="32" rx="27" ry="32" fill="#22c55e" />
          <ellipse cx="21" cy="20" rx="9" ry="12" fill="#86efac" opacity="0.6" />
          <polygon points="26,62 32,62 29,67" fill="#16a34a" />
          <path d="M29 67 Q22 80, 29 95" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Ice Cyan Balloon (Mid Left) */}
      <div className="absolute top-52 left-[5%] sm:left-[8%] animate-balloon-bob transform-gpu will-change-transform" style={{ animationDelay: '-1.8s' }}>
        <svg width="42" height="72" viewBox="0 0 48 84" fill="none" className="drop-shadow-lg">
          <ellipse cx="24" cy="26" rx="22" ry="26" fill="#06b6d4" />
          <ellipse cx="18" cy="16" rx="7" ry="10" fill="#a5f3fc" opacity="0.6" />
          <polygon points="21,50 27,50 24,55" fill="#0891b2" />
          <path d="M24 55 Q30 68, 24 82" stroke="#a5f3fc" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Golden Yellow Balloon (Lower Left) */}
      <div className="absolute bottom-20 left-[3%] sm:left-[5%] animate-balloon-bob transform-gpu will-change-transform" style={{ animationDelay: '-2.5s' }}>
        <svg width="40" height="70" viewBox="0 0 44 76" fill="none" className="drop-shadow-lg">
          <ellipse cx="22" cy="24" rx="20" ry="24" fill="#eab308" />
          <ellipse cx="16" cy="15" rx="6" ry="9" fill="#fef08a" opacity="0.7" />
          <polygon points="19,46 25,46 22,50" fill="#ca8a04" />
          <path d="M22 50 Q16 62, 22 75" stroke="#fef08a" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Sky Blue Balloon (Mid Right near recipient name) */}
      <div className="absolute top-36 right-[12%] sm:right-[16%] animate-balloon-bob transform-gpu will-change-transform hidden sm:block" style={{ animationDelay: '-1.2s' }}>
        <svg width="42" height="72" viewBox="0 0 50 86" fill="none" className="drop-shadow-lg">
          <ellipse cx="25" cy="27" rx="23" ry="27" fill="#38bdf8" />
          <ellipse cx="19" cy="17" rx="7" ry="10" fill="#bae6fd" opacity="0.6" />
          <polygon points="22,52 28,52 25,56" fill="#0284c7" />
          <path d="M25 56 Q19 70, 25 84" stroke="#bae6fd" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Royal Sapphire Balloon (Lower Right) */}
      <div className="absolute bottom-28 right-[10%] sm:right-[14%] animate-balloon-bob transform-gpu will-change-transform hidden sm:block" style={{ animationDelay: '-3.1s' }}>
        <svg width="38" height="66" viewBox="0 0 42 74" fill="none" className="drop-shadow-lg">
          <ellipse cx="21" cy="23" rx="19" ry="23" fill="#3b82f6" />
          <ellipse cx="16" cy="15" rx="6" ry="8" fill="#bfdbfe" opacity="0.7" />
          <polygon points="18,44 24,44 21,48" fill="#1d4ed8" />
          <path d="M21 48 Q26 60, 21 72" stroke="#bfdbfe" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* 8. FALLING CONFETTI PARTICLES (Linear infinite drift across screen) */}
      <div className="absolute top-0 left-[15%] w-3 h-2 bg-[#38bdf8] animate-confetti-fall rounded-sm opacity-80" style={{ animationDuration: '10s', animationDelay: '0s' }} />
      <div className="absolute top-0 left-[35%] w-2.5 h-2 bg-[#7dd3fc] animate-confetti-fall rounded-sm opacity-80" style={{ animationDuration: '13s', animationDelay: '-4s' }} />
      <div className="absolute top-0 left-[55%] w-3 h-2.5 bg-[#facc15] animate-confetti-fall rounded-sm opacity-85" style={{ animationDuration: '11s', animationDelay: '-7s' }} />
      <div className="absolute top-0 left-[75%] w-2 h-2 bg-white animate-confetti-fall rounded-full opacity-75" style={{ animationDuration: '14s', animationDelay: '-2s' }} />
      <div className="absolute top-0 left-[88%] w-3 h-1.5 bg-[#60a5fa] animate-confetti-fall rounded-sm opacity-80" style={{ animationDuration: '12s', animationDelay: '-9s' }} />
      <div className="absolute top-0 left-[5%] w-2.5 h-2 bg-[#38bdf8] animate-confetti-fall rounded-sm opacity-75" style={{ animationDuration: '15s', animationDelay: '-5s' }} />
    </div>
  );
}
