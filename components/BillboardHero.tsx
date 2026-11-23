'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Share2, ArrowRight, ChevronDown, PartyPopper, Lock } from 'lucide-react';
import ShareModal from './ShareModal';
import MemeticStickers from './MemeticStickers';
import BirthdayCakeGraphic from './BirthdayCakeGraphic';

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

  // Default to Jay Talpade wished by Arnav
  const displayDedication = dedication || {
    id: 'rahul-patil-1',
    slug: 'rahul-patil-birthday-beta',
    recipientName: 'Rahul Patil',
    birthdayDate: new Date().toISOString().split('T')[0],
    headingTemplate: 'the biggest beta',
    customHeading: 'the biggest beta',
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
    'the biggest beta';

  return (
    <section className="relative min-h-screen flex flex-col justify-between billboard-stage-bg overflow-hidden text-white px-4 sm:px-8 lg:px-14 pt-8 pb-6 select-none">
      {/* 1. EXACT STAGE SPOTLIGHT GLOW (Behind Cake) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] sm:left-[18%] top-[20%] w-[380px] sm:w-[500px] h-[380px] sm:h-[500px] rounded-[50%] stage-glow-spot blur-[70px] sm:blur-[100px] animate-stage-glow -z-10"
      />

      {/* 2. VIGNETTE OVERLAY */}
      <div className="pointer-events-none absolute inset-0 stage-vignette -z-10" />

      {/* 3. MEMETIC STICKERS, BALLOONS & FALLING CONFETTI */}
      <MemeticStickers />

      {/* 4. MAIN BILLBOARD STAGE */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto">
        
        {/* LEFT COLUMN: 3D CAKE OR USER REAL UPLOAD */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
          <div className="relative group">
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
                  <span className="text-xs font-semibold text-gray-900 tracking-wider uppercase font-display">
                    Happy Birthday {displayDedication.recipientName}!
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <BirthdayCakeGraphic />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: HEADLINE, RECIPIENT NAME & MESSAGE (GTA PRICEDOWN STYLING) */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-3 sm:space-y-4">
          
          {/* Headline in GTA Font */}
          <p className="font-gta text-[clamp(2.1rem,7.2vw,3.4rem)] lg:text-[clamp(2.8rem,4.8vw,5rem)] font-bold leading-[1.05] tracking-wide text-white/95 uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
            Happy birthday to {headingText}
          </p>

          {/* RECIPIENT NAME in GTA Font */}
          <p className="font-gta text-[clamp(3.4rem,13vw,5.6rem)] lg:text-[clamp(4.8rem,8.8vw,9.5rem)] font-bold leading-[0.98] tracking-wider name-lodu-gradient py-1 uppercase">
            {displayDedication.recipientName}
          </p>

          {/* THE MESSAGE: Directly on neat background without any box */}
          <blockquote className="mx-auto lg:mx-0 max-w-[54ch] text-[clamp(0.95rem,1.9vw,1.15rem)] lg:text-[clamp(1.1rem,1.6vw,1.6rem)] leading-snug text-white/80 font-normal">
            <span aria-hidden="true" className="mr-0.5 font-display text-white/25">“</span>
            {displayDedication.message}
            <span aria-hidden="true" className="ml-0.5 font-display text-white/25">”</span>
          </blockquote>

          {/* WISHED BY BADGE & SHARE */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/60">
              <PartyPopper className="w-3.5 h-3.5 text-[#38bdf8]" />
              WISHED BY {senderText}
            </span>

            <button
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] hover:bg-white/10 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-medium text-white/60 hover:text-white transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-[#38bdf8]" />
              <span>Share Billboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. FOOTER OF THE BILLBOARD SCREEN */}
      <div className="relative z-20 w-full flex flex-col items-center justify-center pt-6 pb-2 space-y-3">
        {/* Solid Prominent Booking Button */}
        <Link
          href="/book"
          className="w-full sm:w-auto px-10 sm:px-14 py-4 sm:py-5 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-black text-base sm:text-xl rounded-2xl shadow-[0_0_35px_rgba(37,99,235,0.65)] hover:shadow-[0_0_50px_rgba(37,99,235,0.85)] transition-all flex items-center justify-center gap-3 border border-blue-400/50"
        >
          <span>BOOK THIS BILLBOARD FOR YOUR BETA — ₹{priceInr}</span>
          <ArrowRight className="w-6 h-6 shrink-0" />
        </Link>

        {/* Value Props & Subtle Book This Screen Indicator */}
        <div className="flex items-center gap-3 text-xs text-white/50 font-semibold">
          <span className="flex items-center gap-1 text-emerald-400">
            <Lock className="w-3.5 h-3.5" />
            1 Date = 1 Beta Only
          </span>
          <span>•</span>
          <span>Direct UPI</span>
          <span>•</span>
          <span>Permanent Link</span>
        </div>

        <a
          href="#explore-more"
          className="group flex flex-col items-center gap-1 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 hover:text-white transition-colors pt-2"
        >
          <span>Book this screen & details</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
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
