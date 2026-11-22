'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Calendar, Share2, ArrowRight, ChevronDown, Sparkles, Lock } from 'lucide-react';
import ShareModal from './ShareModal';

interface BillboardHeroProps {
  dedication: {
    id: string;
    slug: string;
    recipientName: string;
    birthdayDate: string;
    headingTemplate: string;
    customHeading?: string | null;
    message: string;
    senderName?: string | null;
    isAnonymous: boolean;
    photos: string[];
  } | null;
  priceInr: number;
}

export default function BillboardHero({ dedication, priceInr = 75 }: BillboardHeroProps) {
  const [shareOpen, setShareOpen] = useState(false);

  // Default to Jay Talpade wished by Arnav if no custom dedication is passed
  const displayDedication = dedication || {
    id: 'jay-talpade-1',
    slug: 'jay-talpade-birthday-beta',
    recipientName: 'Jay Talpade',
    birthdayDate: new Date().toISOString().split('T')[0],
    headingTemplate: 'Today is the birthday of my beta',
    customHeading: 'birthday of my beta',
    message:
      'Happy Birthday Jay bhai ❤️ Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately. 😂',
    senderName: 'Arnav',
    isAnonymous: false,
    photos: [],
  };

  const senderText = displayDedication.isAnonymous
    ? 'A Secret Admirer'
    : displayDedication.senderName || 'Arnav';

  const headingText =
    displayDedication.customHeading ||
    displayDedication.headingTemplate ||
    'Today is the birthday of my beta';

  return (
    <section className="relative min-h-[94vh] sm:min-h-screen flex flex-col justify-between billboard-blue-bg overflow-hidden text-white px-4 sm:px-8 lg:px-16 pt-8 sm:pt-14 pb-8 select-none">
      {/* Deep Blue Ambient Glow Spots */}
      <div className="absolute top-1/4 right-1/4 w-[550px] h-[550px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[130px] pointer-events-none" />

      {/* FLOATING MEMETIC STICKERS & BALLOONS WITH REAL MOTION */}
      {/* 1. Green Balloon (Drifting top left) */}
      <div className="absolute top-14 left-[10%] sm:left-[15%] animate-float-balloon-1 pointer-events-none z-10">
        <svg width="56" height="92" viewBox="0 0 58 96" fill="none" className="drop-shadow-lg">
          <ellipse cx="29" cy="32" rx="27" ry="32" fill="#22c55e" />
          <ellipse cx="21" cy="20" rx="9" ry="12" fill="#86efac" opacity="0.6" />
          <polygon points="26,62 32,62 29,67" fill="#16a34a" />
          <path d="M29 67 Q22 80, 29 95" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* 2. Pink Balloon (Mid left) */}
      <div className="absolute top-48 left-[5%] sm:left-[8%] animate-float-balloon-2 pointer-events-none z-10">
        <svg width="48" height="82" viewBox="0 0 48 84" fill="none" className="drop-shadow-lg">
          <ellipse cx="24" cy="26" rx="22" ry="26" fill="#ec4899" />
          <ellipse cx="18" cy="16" rx="7" ry="10" fill="#fbcfe8" opacity="0.6" />
          <polygon points="21,50 27,50 24,55" fill="#db2777" />
          <path d="M24 55 Q30 68, 24 82" stroke="#fbcfe8" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* 3. Golden Yellow Balloon (Bottom left) */}
      <div className="absolute bottom-28 left-[4%] sm:left-[9%] animate-meme-drift pointer-events-none z-10">
        <svg width="44" height="74" viewBox="0 0 44 76" fill="none" className="drop-shadow-lg">
          <ellipse cx="22" cy="24" rx="20" ry="24" fill="#eab308" />
          <ellipse cx="16" cy="15" rx="6" ry="9" fill="#fef08a" opacity="0.7" />
          <polygon points="19,46 25,46 22,50" fill="#ca8a04" />
          <path d="M22 50 Q16 62, 22 75" stroke="#fef08a" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* 4. Electric Sky Blue Balloon (Right upper) */}
      <div className="absolute top-24 right-[8%] sm:right-[14%] animate-float-balloon-1 pointer-events-none z-10 hidden sm:block">
        <svg width="50" height="84" viewBox="0 0 50 86" fill="none" className="drop-shadow-lg">
          <ellipse cx="25" cy="27" rx="23" ry="27" fill="#38bdf8" />
          <ellipse cx="19" cy="17" rx="7" ry="10" fill="#bae6fd" opacity="0.6" />
          <polygon points="22,52 28,52 25,56" fill="#0284c7" />
          <path d="M25 56 Q19 70, 25 84" stroke="#bae6fd" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* 5. Violet Balloon (Right lower) */}
      <div className="absolute bottom-32 right-[6%] sm:right-[11%] animate-float-balloon-2 pointer-events-none z-10 hidden sm:block">
        <svg width="42" height="72" viewBox="0 0 42 74" fill="none" className="drop-shadow-lg">
          <ellipse cx="21" cy="23" rx="19" ry="23" fill="#a855f7" />
          <ellipse cx="16" cy="15" rx="6" ry="8" fill="#e9d5ff" opacity="0.7" />
          <polygon points="18,44 24,44 21,48" fill="#7e22ce" />
          <path d="M21 48 Q26 60, 21 72" stroke="#e9d5ff" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* AUTHENTIC MEMETIC STICKERS (Floating with keyframe animations) */}
      {/* Meme 1: Screaming Fish (Top Left) */}
      <div className="absolute top-8 left-[6%] sm:left-[11%] animate-meme-wiggle hidden sm:block pointer-events-none z-15">
        <div className="bg-[#0f172a]/80 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-blue-400/30 text-xs font-black shadow-xl flex items-center gap-1.5">
          <span className="text-xl">🐟</span>
          <span className="text-[10px] text-blue-200 uppercase tracking-wider font-extrabold">BETA AWAITED</span>
        </div>
      </div>

      {/* Meme 2: Dancing Dog (Top Right) */}
      <div className="absolute top-10 right-[18%] animate-meme-drift hidden md:block pointer-events-none z-15">
        <div className="bg-[#0f172a]/80 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-sky-400/30 text-xs font-black shadow-xl flex items-center gap-1.5">
          <span className="text-xl">🐶</span>
          <span className="text-[10px] text-sky-200 font-extrabold uppercase">Dancing Beta</span>
        </div>
      </div>

      {/* Meme 3: Cat with glasses / cigarette (Bottom Right) */}
      <div className="absolute bottom-24 right-[15%] animate-meme-wiggle hidden lg:block pointer-events-none z-15">
        <div className="bg-[#0f172a]/80 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-amber-400/30 text-xs font-black shadow-xl flex items-center gap-1.5">
          <span className="text-lg">🐱🚬</span>
          <span className="text-[10px] text-amber-200 font-extrabold uppercase">Beta Ji Pranam</span>
        </div>
      </div>

      {/* MAIN BILLBOARD CONTENT */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto pt-2 sm:pt-4">
        
        {/* LEFT COLUMN: BIRTHDAY CAKE & USER PHOTO (NO STOCK/AI IMAGES) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-blue-500/15 rounded-full blur-3xl transform scale-110 pointer-events-none" />

            {/* If user uploaded a real photo, render it; otherwise render clean Birthday Cake & no fake AI people */}
            {displayDedication.photos && displayDedication.photos.length > 0 ? (
              <div className="relative w-64 sm:w-80 aspect-[4/5] bg-white p-3.5 pb-8 rounded-3xl shadow-2xl rotate-[-2deg] border border-white/20">
                <div className="w-full h-[82%] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200">
                  <img
                    src={displayDedication.photos[0]}
                    alt={displayDedication.recipientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs font-black text-gray-900 tracking-wide uppercase">
                    🎂 Happy Birthday Jay!
                  </span>
                </div>
              </div>
            ) : (
              /* REAL CAKE ILLUSTRATION WITH ANIMATED FLICKERING CANDLES */
              <div className="relative flex flex-col items-center">
                <div className="w-56 sm:w-72 h-56 sm:h-72 flex items-center justify-center drop-shadow-[0_15px_30px_rgba(37,99,235,0.35)]">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    {/* Candle 1 (Left) */}
                    <rect x="70" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
                    <ellipse cx="73" cy="52" rx="4" ry="7" fill="#facc15" className="animate-candle" />
                    <ellipse cx="73" cy="53" rx="2" ry="4" fill="#f97316" />

                    {/* Candle 2 (Center) */}
                    <rect x="97" y="50" width="6" height="36" rx="2" fill="#60a5fa" />
                    <ellipse cx="100" cy="43" rx="4.5" ry="8" fill="#facc15" className="animate-candle" />
                    <ellipse cx="100" cy="44" rx="2.5" ry="4.5" fill="#f97316" />

                    {/* Candle 3 (Right) */}
                    <rect x="124" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
                    <ellipse cx="127" cy="52" rx="4" ry="7" fill="#facc15" className="animate-candle" />
                    <ellipse cx="127" cy="53" rx="2" ry="4" fill="#f97316" />

                    {/* Frosting Scallops */}
                    <path
                      d="M 50 86 Q 100 82 150 86 L 150 94 Q 138 106 125 94 Q 112 106 100 94 Q 88 106 75 94 Q 62 106 50 94 Z"
                      fill="#fef08a"
                    />

                    {/* Cake Top Layer */}
                    <rect x="50" y="86" width="100" height="28" rx="6" fill="#bfdbfe" />
                    <circle cx="62" cy="104" r="5" fill="#60a5fa" />
                    <circle cx="87" cy="107" r="6" fill="#60a5fa" />
                    <circle cx="113" cy="105" r="5.5" fill="#60a5fa" />
                    <circle cx="138" cy="104" r="5" fill="#60a5fa" />

                    {/* Middle Filling */}
                    <rect x="46" y="112" width="108" height="10" fill="#2563eb" />

                    {/* Cake Base */}
                    <rect x="44" y="122" width="112" height="36" rx="8" fill="#fed7aa" />
                    <circle cx="60" cy="136" r="2.5" fill="#38bdf8" />
                    <circle cx="78" cy="144" r="2.5" fill="#f43f5e" />
                    <circle cx="98" cy="134" r="3" fill="#a855f7" />
                    <circle cx="118" cy="142" r="2.5" fill="#22c55e" />
                    <circle cx="138" cy="135" r="2.5" fill="#facc15" />

                    {/* Plate */}
                    <ellipse cx="100" cy="162" rx="68" ry="8" fill="#cbd5e1" opacity="0.9" />
                  </svg>
                </div>
                <div className="mt-1 px-3 py-1 rounded-xl bg-blue-950/70 border border-blue-500/20 text-[11px] text-blue-200 font-semibold">
                  Photo is optional • Upload when booking your Beta
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: RECIPIENT NAME, MESSAGE & BIG OBVIOUS SOLID CTA */}
        <div className="lg:col-span-7 space-y-5 text-left">
          
          {/* Header Tag & Subheading */}
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-500/30 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              1 Date = 1 Beta Only • Live Billboard
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Happy birthday to the biggest beta
            </h2>
          </div>

          {/* RECIPIENT NAME: JAY TALPADE */}
          <div className="py-0.5">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight name-ice-glow leading-[1.05]">
              {displayDedication.recipientName}
            </h1>
          </div>

          {/* THE MESSAGE QUOTATION */}
          <div className="max-w-2xl bg-[#091124]/90 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-blue-500/20 shadow-xl">
            <p className="text-sm sm:text-lg text-slate-100 leading-relaxed font-medium">
              “{displayDedication.message}”
            </p>
          </div>

          {/* WISHED BY BADGE & SHARE */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0f172a] border border-blue-400/30 text-xs sm:text-sm font-bold text-slate-200 shadow-md">
              <span className="text-blue-400">🪄</span>
              <span className="tracking-wider uppercase">WISHED BY {senderText}</span>
            </div>

            <button
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1e293b] hover:bg-[#334155] border border-slate-700 text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-blue-400" />
              Share Billboard
            </button>
          </div>

          {/* MASSIVE, OBVIOUS, SOLID CTA BUTTON (NO GRADIENTS) */}
          <div className="pt-4 sm:pt-6 space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/book"
                className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-black text-lg sm:text-xl rounded-2xl shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all flex items-center justify-center gap-3 border border-blue-400/40"
              >
                <span>BOOK THIS BILLBOARD FOR YOUR BETA — ₹{priceInr}</span>
                <ArrowRight className="w-6 h-6 shrink-0" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-semibold">
              <span className="flex items-center gap-1 text-emerald-400">
                <Lock className="w-3.5 h-3.5" />
                Only 1 person per day (100% exclusive)
              </span>
              <span>•</span>
              <span>Direct UPI QR payment</span>
              <span>•</span>
              <span>Permanent link to share</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom subtle indicator */}
      <div className="relative z-20 text-center pt-6 pb-2">
        <a
          href="#how-it-works"
          className="inline-flex flex-col items-center gap-1 text-[11px] font-black tracking-widest uppercase text-slate-400 hover:text-white transition-colors"
        >
          <span>HOW IT WORKS & DATE BOOKING</span>
          <ChevronDown className="w-4 h-4 text-blue-400 animate-bounce" />
        </a>
      </div>

      {/* Share Modal */}
      {shareOpen && (
        <ShareModal
          isOpen={shareOpen}
          onClose={() => setShareOpen(false)}
          url={`/d/${displayDedication.slug}`}
          recipientName={displayDedication.recipientName}
          heading={headingText}
        />
      )}
    </section>
  );
}
