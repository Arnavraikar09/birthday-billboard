import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import ConfettiTrigger from '@/components/ConfettiTrigger';
import { Sparkles, Calendar } from 'lucide-react';
import ShareModalClientWrapper from './ShareModalClientWrapper';

export const revalidate = 0;

export default async function DedicationPage({ params }: { params: { slug: string } }) {
  const { slug } = params;

  const dedication = await prisma.booking.findFirst({
    where: {
      slug: slug,
      status: 'APPROVED',
    },
  });

  if (!dedication) {
    notFound();
  }

  let photos: string[] = [];
  try {
    photos = JSON.parse(dedication.photos);
  } catch {
    photos = [];
  }

  const displayDate = new Date(dedication.birthdayDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const senderText = dedication.isAnonymous
    ? 'A Secret Admirer'
    : dedication.senderName || 'Arnav';

  const headingText =
    dedication.customHeading ||
    dedication.headingTemplate ||
    'Today is the birthday of my beta';

  return (
    <div className="min-h-screen bg-[#030611] text-white">
      {/* 1. Confetti cannon on page load */}
      <ConfettiTrigger />

      {/* 2. THE DEDICATED FULL-SCREEN BILLBOARD (1 DATE = 1 BETA ONLY) */}
      <div className="relative min-h-[92vh] flex flex-col justify-between billboard-blue-bg overflow-hidden px-4 sm:px-8 lg:px-16 pt-8 pb-12 select-none">
        {/* Ambient background glow layers */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-sky-500/10 rounded-full blur-[130px] pointer-events-none" />

        {/* Floating Balloons */}
        <div className="absolute top-14 left-[12%] animate-float-balloon-1 pointer-events-none z-10">
          <svg width="52" height="88" viewBox="0 0 58 96" fill="none">
            <ellipse cx="29" cy="32" rx="27" ry="32" fill="#22c55e" />
            <ellipse cx="21" cy="20" rx="9" ry="12" fill="#86efac" opacity="0.6" />
            <polygon points="26,62 32,62 29,67" fill="#16a34a" />
            <path d="M29 67 Q22 80, 29 95" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.7" />
          </svg>
        </div>

        <div className="absolute top-40 left-[8%] animate-float-balloon-2 pointer-events-none z-10">
          <svg width="44" height="76" viewBox="0 0 48 84" fill="none">
            <ellipse cx="24" cy="26" rx="22" ry="26" fill="#ec4899" />
            <ellipse cx="18" cy="16" rx="7" ry="10" fill="#fbcfe8" opacity="0.6" />
            <polygon points="21,50 27,50 24,55" fill="#db2777" />
            <path d="M24 55 Q30 68, 24 82" stroke="#fbcfe8" strokeWidth="1.5" fill="none" opacity="0.7" />
          </svg>
        </div>

        <div className="absolute top-24 right-[10%] animate-float-balloon-1 pointer-events-none z-10 hidden sm:block">
          <svg width="46" height="80" viewBox="0 0 50 86" fill="none">
            <ellipse cx="25" cy="27" rx="23" ry="27" fill="#38bdf8" />
            <ellipse cx="19" cy="17" rx="7" ry="10" fill="#bae6fd" opacity="0.6" />
            <polygon points="22,52 28,52 25,56" fill="#0284c7" />
            <path d="M25 56 Q19 70, 25 84" stroke="#bae6fd" strokeWidth="1.5" fill="none" opacity="0.7" />
          </svg>
        </div>

        {/* Billboard Container */}
        <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto pt-4">
          
          {/* Photo / Cake Column (NO STOCK PHOTOS!) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
            {photos.length > 0 ? (
              <div className="relative w-64 sm:w-80 aspect-[4/5] bg-white p-3.5 pb-8 rounded-3xl shadow-2xl rotate-[-2deg] border border-white/20">
                <div className="w-full h-[82%] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200">
                  <img
                    src={photos[0]}
                    alt={dedication.recipientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs font-black text-gray-900 tracking-wide uppercase">
                    🎂 Happy Birthday {dedication.recipientName}!
                  </span>
                </div>
              </div>
            ) : (
              /* Cake Illustration */
              <div className="relative flex flex-col items-center">
                <div className="w-56 sm:w-72 h-56 sm:h-72 flex items-center justify-center drop-shadow-[0_15px_30px_rgba(37,99,235,0.35)]">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    <rect x="70" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
                    <ellipse cx="73" cy="52" rx="4" ry="7" fill="#facc15" />
                    <rect x="97" y="50" width="6" height="36" rx="2" fill="#60a5fa" />
                    <ellipse cx="100" cy="43" rx="4.5" ry="8" fill="#facc15" />
                    <rect x="124" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
                    <ellipse cx="127" cy="52" rx="4" ry="7" fill="#facc15" />
                    <rect x="50" y="86" width="100" height="28" rx="6" fill="#bfdbfe" />
                    <circle cx="62" cy="104" r="5" fill="#60a5fa" />
                    <circle cx="87" cy="107" r="6" fill="#60a5fa" />
                    <circle cx="113" cy="105" r="5.5" fill="#60a5fa" />
                    <circle cx="138" cy="104" r="5" fill="#60a5fa" />
                    <rect x="46" y="112" width="108" height="10" fill="#2563eb" />
                    <rect x="44" y="122" width="112" height="36" rx="8" fill="#fed7aa" />
                    <ellipse cx="100" cy="162" rx="68" ry="8" fill="#cbd5e1" opacity="0.9" />
                  </svg>
                </div>
                <div className="mt-1 px-3 py-1 rounded-xl bg-blue-950/70 border border-blue-500/20 text-[11px] text-blue-200 font-semibold">
                  1 Date = 1 Exclusive Beta
                </div>
              </div>
            )}
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-500/30 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                Exclusive Birthday Billboard • {displayDate}
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                {headingText}
              </h2>
            </div>

            <div className="py-0.5">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight name-ice-glow leading-[1.05]">
                {dedication.recipientName}
              </h1>
            </div>

            <div className="max-w-2xl bg-[#091124]/90 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-blue-500/20 shadow-xl">
              <p className="text-sm sm:text-lg text-slate-100 leading-relaxed font-medium">
                “{dedication.message}”
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0f172a] border border-blue-400/30 text-xs sm:text-sm font-bold text-slate-200 shadow-md">
              <span className="text-blue-400">🪄</span>
              <span className="tracking-wider uppercase">WISHED BY {senderText}</span>
            </div>

            {/* Social Share & Report Toolbar */}
            <div className="pt-2 max-w-xl">
              <ShareModalClientWrapper
                bookingId={dedication.id}
                recipientName={dedication.recipientName}
                heading={headingText}
                url={`/d/${dedication.slug}`}
              />
            </div>
          </div>
        </div>

        {/* Back to Today's Billboard */}
        <div className="relative z-20 text-center pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            ← View Today's Main Billboard
          </Link>
        </div>
      </div>

      {/* 3. SOLID CTA BANNER (NO GRADIENTS) */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-[#0b1329] border border-blue-900/40 rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            Want to Dedicate a Billboard for Your Beta?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
            Reserve their birthday on the official billboard. Only 1 person takes over the entire website for the day.
          </p>
          <div className="pt-2">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-xl text-sm shadow-lg transition-all"
            >
              <Calendar className="w-4 h-4" />
              Book a Billboard Date (₹75)
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
