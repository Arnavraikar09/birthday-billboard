'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, Calendar, Share2, Heart, ChevronDown, Cake, ArrowRight } from 'lucide-react';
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
    ranking?: number | null;
  } | null;
  priceInr: number;
}

export default function BillboardHero({ dedication, priceInr }: BillboardHeroProps) {
  const [shareOpen, setShareOpen] = useState(false);

  const displayDedication = dedication || {
    id: 'demo-1',
    slug: 'jatin-abrol-my-beta',
    recipientName: 'Jatin Abrol',
    birthdayDate: new Date().toISOString().split('T')[0],
    headingTemplate: 'Today is the birthday of my beta',
    customHeading: 'birthday of my beta',
    message:
      'Happy Birthday Jatin bhai ❤️ Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately. 😂',
    senderName: 'Harsh',
    isAnonymous: false,
    photos: [],
    ranking: 1,
  };

  const senderText = displayDedication.isAnonymous
    ? 'A Secret Admirer'
    : displayDedication.senderName || 'Your Favourite Dost';

  const headingText =
    displayDedication.customHeading ||
    displayDedication.headingTemplate ||
    'Today is the birthday of my beta';

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-between billboard-bg overflow-hidden text-white px-4 sm:px-8 lg:px-16 pt-8 sm:pt-14 pb-10 select-none">
      {/* Ambient background glow layers */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-pink-600/15 rounded-full blur-[130px] pointer-events-none" />

      {/* FLOATING DECORATIVE BALLOONS (Handcrafted SVG balloons with realistic strings) */}
      {/* Balloon 1: Vibrant Green (Left Top) */}
      <div className="absolute top-16 left-[12%] sm:left-[16%] animate-float-slow pointer-events-none z-10">
        <svg width="58" height="96" viewBox="0 0 58 96" fill="none" className="drop-shadow-lg">
          <ellipse cx="29" cy="32" rx="27" ry="32" fill="#22c55e" />
          <ellipse cx="21" cy="20" rx="9" ry="12" fill="#86efac" opacity="0.6" />
          <polygon points="26,62 32,62 29,67" fill="#16a34a" />
          <path d="M29 67 Q22 80, 29 95" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Balloon 2: Bubblegum Pink (Left Mid) */}
      <div className="absolute top-44 left-[6%] sm:left-[10%] animate-float-gentle pointer-events-none z-10">
        <svg width="48" height="84" viewBox="0 0 48 84" fill="none" className="drop-shadow-lg">
          <ellipse cx="24" cy="26" rx="22" ry="26" fill="#ec4899" />
          <ellipse cx="18" cy="16" rx="7" ry="10" fill="#fbcfe8" opacity="0.6" />
          <polygon points="21,50 27,50 24,55" fill="#db2777" />
          <path d="M24 55 Q30 68, 24 82" stroke="#fbcfe8" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Balloon 3: Golden Yellow (Left Bottom) */}
      <div className="absolute bottom-28 left-[4%] sm:left-[8%] animate-float-drift pointer-events-none z-10">
        <svg width="44" height="76" viewBox="0 0 44 76" fill="none" className="drop-shadow-lg">
          <ellipse cx="22" cy="24" rx="20" ry="24" fill="#eab308" />
          <ellipse cx="16" cy="15" rx="6" ry="9" fill="#fef08a" opacity="0.7" />
          <polygon points="19,46 25,46 22,50" fill="#ca8a04" />
          <path d="M22 50 Q16 62, 22 75" stroke="#fef08a" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Balloon 4: Lavender Purple (Right Center) */}
      <div className="absolute top-28 right-[8%] sm:right-[14%] animate-float-slow pointer-events-none z-10 hidden sm:block">
        <svg width="50" height="86" viewBox="0 0 50 86" fill="none" className="drop-shadow-lg">
          <ellipse cx="25" cy="27" rx="23" ry="27" fill="#a855f7" />
          <ellipse cx="19" cy="17" rx="7" ry="10" fill="#e9d5ff" opacity="0.6" />
          <polygon points="22,52 28,52 25,56" fill="#9333ea" />
          <path d="M25 56 Q19 70, 25 84" stroke="#e9d5ff" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Balloon 5: Sky Blue (Right Lower) */}
      <div className="absolute bottom-36 right-[5%] sm:right-[10%] animate-float-drift pointer-events-none z-10 hidden sm:block">
        <svg width="42" height="74" viewBox="0 0 42 74" fill="none" className="drop-shadow-lg">
          <ellipse cx="21" cy="23" rx="19" ry="23" fill="#38bdf8" />
          <ellipse cx="16" cy="15" rx="6" ry="8" fill="#bae6fd" opacity="0.7" />
          <polygon points="18,44 24,44 21,48" fill="#0284c7" />
          <path d="M21 48 Q26 60, 21 72" stroke="#bae6fd" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      {/* Subtle Party Confetti Particles Floating */}
      <div className="absolute top-20 left-[24%] w-3 h-3 bg-pink-400 rotate-45 rounded-sm opacity-60 animate-float-drift" />
      <div className="absolute top-40 right-[28%] w-3 h-3 bg-amber-300 rotate-12 rounded-sm opacity-60 animate-float-slow" />
      <div className="absolute bottom-40 left-[35%] w-2.5 h-2.5 bg-cyan-400 -rotate-12 rounded-sm opacity-50 animate-float-gentle" />
      <div className="absolute top-1/2 left-[5%] w-3 h-3 bg-emerald-400 rotate-45 rounded-sm opacity-50 animate-float-slow" />

      {/* Fun playful sticker memes (like in reference screenshot) */}
      {/* Cute meme sticker 1: Top left cat/dog */}
      <div className="absolute top-8 left-[6%] sm:left-[11%] opacity-90 animate-float-gentle hidden sm:block pointer-events-none">
        <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/20 text-xs font-black shadow-xl flex items-center gap-1.5">
          <span className="text-xl">🐱</span>
          <span className="text-[10px] text-pink-200 uppercase tracking-wider font-extrabold">Beta Mode On</span>
        </div>
      </div>

      {/* Cute meme sticker 2: Right sticker */}
      <div className="absolute top-12 right-[18%] opacity-85 animate-float-drift hidden md:block pointer-events-none">
        <div className="bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/15 text-[11px] font-bold shadow-xl flex items-center gap-1">
          <span>🐶</span>
          <span className="text-[10px] text-purple-200">Certified Junior</span>
        </div>
      </div>

      {/* Cute meme sticker 3: Bottom right party sticker */}
      <div className="absolute bottom-20 right-[14%] opacity-85 animate-float-slow hidden lg:block pointer-events-none">
        <div className="bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-white/15 text-xs font-black shadow-xl flex items-center gap-1.5">
          <span className="text-lg">🐻</span>
          <span className="text-[10px] text-amber-200 uppercase">Party Dedo Beta</span>
        </div>
      </div>

      {/* MAIN BILLBOARD CONTENT AREA */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto pt-4 sm:pt-6">
        
        {/* LEFT COLUMN: THE BIRTHDAY CAKE & POLAROID PHOTO DISPLAY */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
          <div className="relative group">
            {/* Illumination behind cake */}
            <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/30 to-amber-400/20 rounded-full blur-3xl transform scale-110 pointer-events-none" />

            {/* If a custom photo exists, display an adorable billboard polaroid; else display the iconic 3D Birthday Cake */}
            {displayDedication.photos && displayDedication.photos.length > 0 ? (
              <div className="relative w-64 sm:w-80 aspect-[4/5] bg-white p-3.5 pb-8 rounded-3xl shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-500 border border-white/30">
                <div className="w-full h-[82%] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200/40">
                  <img
                    src={displayDedication.photos[0]}
                    alt={displayDedication.recipientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs font-black text-gray-800 tracking-wide uppercase">
                    🎂 Happy Birthday Beta!
                  </span>
                </div>

                {/* Floating tape on top */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-amber-200/80 backdrop-blur-sm -rotate-2 rounded-sm shadow-sm" />
              </div>
            ) : (
              /* THE ICONIC BIRTHDAY CAKE ILLUSTRATION (Layered SVG with glowing candles) */
              <div className="relative w-56 sm:w-72 h-56 sm:h-72 flex items-center justify-center animate-pulse-subtle">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_20px_35px_rgba(244,114,182,0.35)]">
                  {/* Candle 1 (Left) */}
                  <rect x="70" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
                  <ellipse cx="73" cy="52" rx="4" ry="7" fill="#facc15" className="animate-pulse" />
                  <ellipse cx="73" cy="53" rx="2" ry="4" fill="#f97316" />

                  {/* Candle 2 (Center - Tallest) */}
                  <rect x="97" y="50" width="6" height="36" rx="2" fill="#ec4899" />
                  <ellipse cx="100" cy="43" rx="4.5" ry="8" fill="#facc15" className="animate-pulse" />
                  <ellipse cx="100" cy="44" rx="2.5" ry="4.5" fill="#f97316" />

                  {/* Candle 3 (Right) */}
                  <rect x="124" y="58" width="6" height="28" rx="2" fill="#a855f7" />
                  <ellipse cx="127" cy="52" rx="4" ry="7" fill="#facc15" className="animate-pulse" />
                  <ellipse cx="127" cy="53" rx="2" ry="4" fill="#f97316" />

                  {/* Cake Top Frosting */}
                  <path
                    d="M 50 86 Q 100 82 150 86 L 150 94 Q 138 106 125 94 Q 112 106 100 94 Q 88 106 75 94 Q 62 106 50 94 Z"
                    fill="#fef08a"
                  />

                  {/* Cake Layer 1 (Cream Frosting) */}
                  <rect x="50" y="86" width="100" height="28" rx="6" fill="#fbcfe8" />
                  {/* Dripping frosting scallops */}
                  <circle cx="62" cy="104" r="5" fill="#f472b6" />
                  <circle cx="87" cy="107" r="6" fill="#f472b6" />
                  <circle cx="113" cy="105" r="5.5" fill="#f472b6" />
                  <circle cx="138" cy="104" r="5" fill="#f472b6" />

                  {/* Middle Filling Layer */}
                  <rect x="46" y="112" width="108" height="10" fill="#f43f5e" />

                  {/* Cake Base Layer */}
                  <rect x="44" y="122" width="112" height="36" rx="8" fill="#fed7aa" />
                  {/* Decorative sprinkles */}
                  <circle cx="60" cy="136" r="2.5" fill="#38bdf8" />
                  <circle cx="78" cy="144" r="2.5" fill="#ec4899" />
                  <circle cx="98" cy="134" r="3" fill="#a855f7" />
                  <circle cx="118" cy="142" r="2.5" fill="#22c55e" />
                  <circle cx="138" cy="135" r="2.5" fill="#facc15" />

                  {/* Plate / Stand */}
                  <ellipse cx="100" cy="162" rx="68" ry="8" fill="#e2e8f0" opacity="0.9" />
                  <ellipse cx="100" cy="165" rx="55" ry="6" fill="#cbd5e1" opacity="0.7" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: THE BILLBOARD COPY & RECIPIENT SHOWCASE */}
        <div className="lg:col-span-7 space-y-5 text-left">
          
          {/* Subheading: "Happy birthday to my beta" */}
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-pink-500/20 text-pink-300 border border-pink-500/30 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-pink-400" />
              Live Birthday Billboard of the Day
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-100 tracking-tight leading-[1.15]">
              Happy birthday to the biggest beta
            </h2>
          </div>

          {/* RECIPIENT NAME (Massive gradient typography like reference screenshot) */}
          <div className="py-1">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight name-gradient leading-[1.05] drop-shadow-2xl">
              {displayDedication.recipientName}
            </h1>
          </div>

          {/* THE PERSONAL MESSAGE QUOTATION */}
          <div className="max-w-2xl bg-black/40 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/10 shadow-xl">
            <p className="text-sm sm:text-lg text-gray-200 leading-relaxed font-medium">
              “{displayDedication.message}”
            </p>
          </div>

          {/* WISHED BY BADGE */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-bold text-gray-200 shadow-lg">
              <span className="text-pink-400">🪄</span>
              <span className="tracking-wider uppercase">WISHED BY {senderText}</span>
            </div>

            <button
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-900/80 hover:bg-gray-800 border border-gray-700 text-xs sm:text-sm font-bold text-amber-300 transition-colors shadow"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Screen
            </button>
          </div>

          {/* THE BIG, NOTICEABLE PRIMARY CTA BUTTON */}
          <div className="pt-4 sm:pt-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 sm:py-5 bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 hover:from-amber-300 hover:via-pink-400 hover:to-purple-500 text-gray-950 font-black text-base sm:text-lg rounded-2xl shadow-[0_0_35px_rgba(236,72,153,0.45)] hover:scale-[1.03] active:scale-[0.98] transition-all border border-white/20"
              >
                <Calendar className="w-6 h-6 text-gray-950" />
                <span>BOOK THIS BILLBOARD FOR YOUR BETA (₹{priceInr})</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <p className="text-xs text-gray-400 mt-2 font-medium flex items-center gap-1.5">
              <span>✨ Only 5 public slots per date</span>
              <span>•</span>
              <span>100% Direct UPI payment</span>
              <span>•</span>
              <span>Permanent shareable link</span>
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM "BOOK THIS SCREEN ⌄" SCROLL PROMPT */}
      <div className="relative z-20 text-center pt-6 pb-2">
        <a
          href="#billboard-details"
          className="inline-flex flex-col items-center gap-1 text-[11px] font-black tracking-widest uppercase text-gray-400 hover:text-white transition-colors"
        >
          <span>BOOK THIS SCREEN & EXPLORE MORE</span>
          <ChevronDown className="w-4 h-4 text-pink-400 animate-bounce" />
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
