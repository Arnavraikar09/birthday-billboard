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

// 10. MAIN CTA BUTTON TEXT (The big booking button at the bottom)
export const DEFAULT_CTA_BUTTON_TEXT = 'Put Your Beta';

// 11. VALUE PROPOSITION TAGS (Shown under the CTA button)
export const DEFAULT_TAG_EXCLUSIVE = '1 Date = 1 Beta Only';
export const DEFAULT_TAG_PAYMENT = 'Direct UPI';
export const DEFAULT_TAG_SHARE = 'Permanent Link';

// 12. SCROLL PROMPT TEXT (Bottom arrow link to details)
export const DEFAULT_SCROLL_TEXT = 'Book this screen & details';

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

  const slug = dedication?.slug || 'today';

  return (
    <section className="relative min-h-screen flex flex-col justify-between bg-transparent overflow-hidden text-white px-4 sm:px-8 lg:px-14 pt-8 pb-6 select-none w-full max-w-full">
      <style
        dangerouslySetInnerHTML={{
          __html: `
            :root, body, .font-helvetica, .font-sans {
              font-family: ${FONT_BODY_AND_MESSAGE} !important;
            }
            .font-cabinet, .hero-main-title, .hero-name {
              font-family: '${FONT_MAIN_HEADLINE_AND_NAME}', ${FONT_BODY_AND_MESSAGE} !important;
            }
            .font-ui, button, .ui-font {
              font-family: ${FONT_UI_AND_BUTTONS} !important;
            }
          `,
        }}
      />

      {/* 1. SEAMLESS AMBIENT SPOTLIGHT GLOW (Behind Cake) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] sm:left-[16%] top-[18%] w-[260px] sm:w-[420px] lg:w-[540px] h-[260px] sm:h-[420px] lg:h-[540px] rounded-full stage-glow-spot blur-[60px] sm:blur-[115px] transform-gpu -z-10"
      />

      {/* 2. LUMINOUS LIGHT POOL (Lower Right) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] sm:right-[10%] bottom-[8%] w-[240px] sm:w-[360px] lg:w-[500px] h-[240px] sm:h-[360px] lg:h-[480px] rounded-full bg-gradient-to-br from-[#c4b5ef]/35 via-[#9b82e3]/20 to-transparent blur-[60px] sm:blur-[120px] transform-gpu -z-10"
      />

      {/* 3. VIGNETTE OVERLAY (Fades smoothly toward the bottom so scrolling flows seamlessly) */}
      <div className="pointer-events-none absolute inset-0 stage-vignette -z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]" />

      {/* 4. SUBTLE GRAIN OVERLAY */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grain-overlay -z-10" />

      {/* 3. MEMETIC STICKERS, BALLOONS & FALLING CONFETTI */}
      <MemeticStickers />

      {/* 4. MAIN BILLBOARD STAGE */}
      <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto">
        
        {/* LEFT COLUMN: 3D ANIMATED BIRTHDAY CAKE */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
          <div className="relative group flex flex-col items-center">
            <BirthdayCakeGraphic />
          </div>
        </div>

        {/* RIGHT COLUMN: HEADLINE, RECIPIENT NAME & MESSAGE */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-3 sm:space-y-4">
          
          {/* Headline */}
          <p
            style={{ fontFamily: `'${FONT_MAIN_HEADLINE_AND_NAME}', ${FONT_BODY_AND_MESSAGE}` }}
            className="font-cabinet text-[clamp(1.9rem,6.8vw,3.4rem)] lg:text-[clamp(2.8rem,4.8vw,5rem)] font-extrabold leading-[1.05] tracking-tight uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] headline-lodu-gradient break-words max-w-full"
          >
            {headline}
          </p>

          {/* Recipient Name */}
          <p
            style={{ fontFamily: `'${FONT_MAIN_HEADLINE_AND_NAME}', ${FONT_BODY_AND_MESSAGE}` }}
            className="font-cabinet text-[clamp(2.5rem,11.5vw,4.5rem)] sm:text-[clamp(3.4rem,13vw,5.6rem)] lg:text-[clamp(4.8rem,8.8vw,9.5rem)] font-black leading-[0.98] tracking-tight name-lodu-gradient py-1 uppercase break-words max-w-full"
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
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 -mt-3.5 sm:-mt-1.5"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/70 whitespace-nowrap min-h-[36px]">
              <PartyPopper className="w-3.5 h-3.5 text-[#c4b5ef] shrink-0" />
              <span className="whitespace-nowrap">WISHED BY {senderText}</span>
            </span>

            <button
              onClick={() => setShareOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] hover:bg-white/10 px-4 py-2 text-[10px] sm:text-[11px] font-medium text-white/70 hover:text-white transition-colors whitespace-nowrap cursor-pointer min-h-[36px]"
            >
              <Share2 className="w-3.5 h-3.5 text-[#c4b5ef] shrink-0" />
              <span className="whitespace-nowrap">Share Billboard</span>
            </button>
          </div>
        </div>
      </div>

      {/* 5. FOOTER OF THE BILLBOARD SCREEN */}
      <div
        style={{ fontFamily: FONT_UI_AND_BUTTONS }}
        className="relative z-20 w-full flex flex-col items-center justify-center pt-2 sm:pt-6 pb-2 space-y-2.5 sm:space-y-3 -mt-3 sm:mt-0"
      >
        {/* Crisp White Booking Button with Black Text */}
        <Link
          href="/book"
          prefetch={true}
          className="group inline-flex items-center justify-center gap-2.5 sm:gap-3.5 w-full max-w-xs sm:w-auto px-8 sm:px-12 py-4 sm:py-4.5 bg-white hover:bg-slate-100 active:scale-[0.98] text-gray-950 font-black text-base sm:text-base md:text-lg rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.75),0_0_30px_rgba(255,255,255,0.28)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.85),0_0_45px_rgba(255,255,255,0.45)] transition-all border border-white whitespace-nowrap -translate-y-2.5 sm:translate-y-0 min-h-[52px]"
        >
          <span className="tracking-wide text-gray-950 whitespace-nowrap">{DEFAULT_CTA_BUTTON_TEXT}</span>
          <ArrowRight className="w-5 h-5 shrink-0 text-gray-950 group-hover:translate-x-1.5 transition-transform" />
        </Link>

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
