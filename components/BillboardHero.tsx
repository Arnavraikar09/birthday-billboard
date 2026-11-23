'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Share2, ArrowRight, ChevronDown, PartyPopper, Lock } from 'lucide-react';
import ShareModal from './ShareModal';
import MemeticStickers from './MemeticStickers';
import BirthdayCakeGraphic from './BirthdayCakeGraphic';

/* ==================================================================================
   BILLBOARD CONFIGURATION (EDIT EVERYTHING ON THE IMMEDIATE PAGE HERE)
   Everything visible on the front screen can be changed right here at the top!
   ================================================================================== */

// ----------------------------------------------------------------------------------
// 🔤 FONT SETTINGS (CHANGE ALL FONTS ON THE WEBSITE RIGHT HERE)
// ----------------------------------------------------------------------------------
// 1. MAIN FONT: Headline ("Happy Birthday to the Best Beta") & Recipient Name ("Rahul Patil")
//    Type any font name: 'Cabinet Grotesk', 'Helvetica Neue', 'Arial', 'Impact', 'Pricedown', etc.
export const FONT_MAIN_HEADLINE_AND_NAME = 'Bricolage Grotesque';

// 2. BODY & MESSAGE FONT: Dedication message quote & general text
//    Type any font name: 'Helvetica Neue', 'Helvetica', 'Arial', 'Inter', 'sans-serif', etc.
export const FONT_BODY_AND_MESSAGE = 'Helvetica Neue, Helvetica, Arial, sans-serif';

// 3. UI FONT: Buttons, Badges ("WISHED BY"), Links & Tags
//    Type any font name: 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif', etc.
export const FONT_UI_AND_BUTTONS = 'Helvetica Neue, Helvetica, Arial, sans-serif';

// 4. (OPTIONAL) WEB FONT URL: Import Google Fonts, Fontshare, or Adobe fonts here
export const FONT_WEB_IMPORT_URL = 'https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800,900&display=swap';

// ----------------------------------------------------------------------------------
// 📝 CONTENT & BILLBOARD DETAILS
// ----------------------------------------------------------------------------------
// 5. MAIN RECIPIENT NAME
export const DEFAULT_RECIPIENT_NAME = 'Rahul Patil';

// 6. HERO HEADLINE (Top line above the recipient name)
export const DEFAULT_HEADLINE_TEXT = 'Happy Birthday to the Best Beta';

// 7. BIRTHDAY WISH / MESSAGE (Displayed directly on screen without any box)
export const DEFAULT_WISH_MESSAGE =
  'Happy Birthday Rahul bhai ❤️ Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately. 😂';

// 8. SENDER NAME / WISHED BY (Shown inside the pill badge with the party popper icon)
export const DEFAULT_WISHED_BY = 'Vijay';

// 9. BILLBOARD PRICE (In INR)
export const DEFAULT_PRICE_INR = 75;

// 10. MAIN CTA BUTTON TEXT (The big solid blue booking button at the bottom)
export const DEFAULT_CTA_BUTTON_TEXT = 'BOOK THIS BILLBOARD FOR YOUR BETA';

// 11. VALUE PROPOSITION TAGS (Shown under the CTA button)
export const DEFAULT_TAG_EXCLUSIVE = '1 Date = 1 Beta Only';
export const DEFAULT_TAG_PAYMENT = 'Direct UPI';
export const DEFAULT_TAG_SHARE = 'Permanent Link';

// 12. SCROLL PROMPT TEXT (Bottom arrow link to How It Works & FAQs)
export const DEFAULT_SCROLL_TEXT = 'Book this screen & details';

// 13. OPTIONAL RECIPIENT PHOTO (Leave empty '' to display our 3D animated cake)
export const DEFAULT_PHOTO_URL = '';

/* ==================================================================================
   END OF CONFIGURATION — Component logic below uses these settings automatically
   ================================================================================== */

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
  priceInr?: number;
}

export default function BillboardHero({
  dedication,
  priceInr = DEFAULT_PRICE_INR,
}: BillboardHeroProps) {
  const [shareOpen, setShareOpen] = useState(false);

  // Fallback cleanly to the top-level constants if no active database dedication is passed
  const recipientName = dedication?.recipientName || DEFAULT_RECIPIENT_NAME;
  const headline =
    (dedication?.customHeading &&
     dedication.customHeading !== 'the biggest beta' &&
     dedication.customHeading !== 'Today is the birthday of my beta')
      ? dedication.customHeading
      : DEFAULT_HEADLINE_TEXT;
  const message = dedication?.message || DEFAULT_WISH_MESSAGE;
  const senderText = dedication?.isAnonymous
    ? 'A Secret Admirer'
    : (dedication?.senderName || DEFAULT_WISHED_BY);

  const photos = dedication?.photos?.length ? dedication.photos : (DEFAULT_PHOTO_URL ? [DEFAULT_PHOTO_URL] : []);
  const slug = dedication?.slug || 'today';

  return (
    <section className="relative min-h-screen flex flex-col justify-between billboard-stage-bg overflow-hidden text-white px-4 sm:px-8 lg:px-14 pt-8 pb-6 select-none">
      {/* Dynamic Font Controller from Top Constants */}
      {FONT_WEB_IMPORT_URL ? (
        <link rel="stylesheet" href={FONT_WEB_IMPORT_URL} />
      ) : null}
      <style>{`
        :root, body, .font-helvetica, .font-sans {
          font-family: ${FONT_BODY_AND_MESSAGE} !important;
        }
        .font-cabinet, .hero-main-title, .hero-name {
          font-family: '${FONT_MAIN_HEADLINE_AND_NAME}', ${FONT_BODY_AND_MESSAGE} !important;
        }
        .font-ui, button, .ui-font {
          font-family: ${FONT_UI_AND_BUTTONS} !important;
        }
      `}</style>

      {/* 1. SEAMLESS AMBIENT SPOTLIGHT GLOW (Behind Cake) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] sm:left-[16%] top-[18%] w-[420px] sm:w-[540px] h-[420px] sm:h-[540px] rounded-full stage-glow-spot blur-[80px] sm:blur-[115px] -z-10"
      />

      {/* 2. LUMINOUS LIGHT POOL (Lower Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] sm:right-[10%] bottom-[8%] w-[360px] sm:w-[500px] h-[360px] sm:h-[480px] rounded-full bg-gradient-to-br from-[#c4b5ef]/35 via-[#9b82e3]/20 to-transparent blur-[85px] sm:blur-[120px] -z-10"
      />

      {/* 3. VIGNETTE OVERLAY */}
      <div className="pointer-events-none absolute inset-0 stage-vignette -z-10" />

      {/* 4. SUBTLE GRAIN OVERLAY */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grain-overlay -z-10" />

      {/* 3. MEMETIC STICKERS, BALLOONS & FALLING CONFETTI */}
      <MemeticStickers />

      {/* 4. MAIN BILLBOARD STAGE */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto">
        
        {/* LEFT COLUMN: 3D CAKE OR USER REAL UPLOAD */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
          <div className="relative group">
            {photos.length > 0 ? (
              <div className="relative w-64 sm:w-80 aspect-[4/5] bg-white p-3.5 pb-8 rounded-3xl shadow-2xl rotate-[-2deg] border border-white/20">
                <div className="w-full h-[82%] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200">
                  <img
                    src={photos[0]}
                    alt={recipientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span
                    style={{ fontFamily: FONT_UI_AND_BUTTONS }}
                    className="text-xs font-semibold text-gray-900 tracking-wider uppercase font-display"
                  >
                    Happy Birthday {recipientName}!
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

        {/* RIGHT COLUMN: HEADLINE, RECIPIENT NAME & MESSAGE */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-3 sm:space-y-4">
          
          {/* Headline */}
          <p
            style={{ fontFamily: `'${FONT_MAIN_HEADLINE_AND_NAME}', ${FONT_BODY_AND_MESSAGE}` }}
            className="font-cabinet text-[clamp(2.1rem,7.2vw,3.4rem)] lg:text-[clamp(2.8rem,4.8vw,5rem)] font-extrabold leading-[1.05] tracking-tight uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] headline-lodu-gradient"
          >
            {headline}
          </p>

          {/* Recipient Name */}
          <p
            style={{ fontFamily: `'${FONT_MAIN_HEADLINE_AND_NAME}', ${FONT_BODY_AND_MESSAGE}` }}
            className="font-cabinet text-[clamp(3.4rem,13vw,5.6rem)] lg:text-[clamp(4.8rem,8.8vw,9.5rem)] font-black leading-[0.98] tracking-tight name-lodu-gradient py-1 uppercase"
          >
            {recipientName}
          </p>

          {/* Birthday Wish Message */}
          <blockquote
            style={{ fontFamily: FONT_BODY_AND_MESSAGE }}
            className="font-helvetica mx-auto lg:mx-0 max-w-[54ch] text-[clamp(0.95rem,1.9vw,1.15rem)] lg:text-[clamp(1.1rem,1.6vw,1.6rem)] leading-snug text-white/80 font-normal"
          >
            <span aria-hidden="true" className="mr-0.5 text-white/25">“</span>
            {message}
            <span aria-hidden="true" className="ml-0.5 text-white/25">”</span>
          </blockquote>

          {/* Wished By Badge & Share */}
          <div
            style={{ fontFamily: FONT_UI_AND_BUTTONS }}
            className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/70">
              <PartyPopper className="w-3.5 h-3.5 text-[#c4b5ef]" />
              WISHED BY {senderText}
            </span>

            <button
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] hover:bg-white/10 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-medium text-white/70 hover:text-white transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-[#c4b5ef]" />
              <span>Share Billboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. FOOTER OF THE BILLBOARD SCREEN */}
      <div
        style={{ fontFamily: FONT_UI_AND_BUTTONS }}
        className="relative z-20 w-full flex flex-col items-center justify-center pt-6 pb-2 space-y-3"
      >
        {/* Violet-Bluish Solid Booking Button */}
        <Link
          href="/book"
          className="w-full sm:w-auto px-10 sm:px-14 py-4 sm:py-5 bg-[#5345ed] hover:bg-[#4536df] active:bg-[#3b2ec9] text-white font-black text-base sm:text-xl rounded-2xl shadow-[0_0_35px_rgba(83,69,237,0.65)] hover:shadow-[0_0_55px_rgba(83,69,237,0.85)] transition-all flex items-center justify-center gap-3 border border-[#9388ff]/40"
        >
          <span>{DEFAULT_CTA_BUTTON_TEXT}</span>
          <ArrowRight className="w-6 h-6 shrink-0" />
        </Link>

        {/* Value Props & Subtle Book This Screen Indicator */}
        <div className="flex items-center gap-3 text-xs text-white/50 font-semibold">
          <span className="flex items-center gap-1 text-emerald-400">
            <Lock className="w-3.5 h-3.5" />
            {DEFAULT_TAG_EXCLUSIVE}
          </span>
          <span>•</span>
          <span>{DEFAULT_TAG_PAYMENT}</span>
          <span>•</span>
          <span>{DEFAULT_TAG_SHARE}</span>
        </div>

        <a
          href="#explore-more"
          className="group flex flex-col items-center gap-1 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white/40 hover:text-white transition-colors pt-2"
        >
          <span>{DEFAULT_SCROLL_TEXT}</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </div>

      {/* Share Modal */}
      {shareOpen && (
        <ShareModal
          isOpen={shareOpen}
          onClose={() => setShareOpen(false)}
          url={`/d/${slug}`}
          recipientName={recipientName}
          heading={headline}
        />
      )}
    </section>
  );
}
