import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import ConfettiTrigger from '@/components/ConfettiTrigger';
import { Sparkles, Calendar, ChevronRight, Award, Cake, ArrowRight, Heart } from 'lucide-react';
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

  // Other approved dedications on the same birthday date
  const peersRaw = await prisma.booking.findMany({
    where: {
      birthdayDate: dedication.birthdayDate,
      status: 'APPROVED',
      id: { not: dedication.id },
    },
    select: {
      id: true,
      slug: true,
      recipientName: true,
      headingTemplate: true,
      customHeading: true,
      ranking: true,
      photos: true,
    },
    orderBy: { ranking: 'asc' },
  });

  const peers = peersRaw.map((p) => {
    let ph: string[] = [];
    try {
      ph = JSON.parse(p.photos);
    } catch {}
    return { ...p, photos: ph };
  });

  const displayDate = new Date(dedication.birthdayDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const senderText = dedication.isAnonymous
    ? 'A Secret Admirer'
    : dedication.senderName || 'Your Favourite Dost';

  const headingText =
    dedication.customHeading ||
    dedication.headingTemplate ||
    'Today is the birthday of my beta';

  return (
    <div className="min-h-screen bg-[#080612] text-white">
      {/* 1. Confetti cannon on page load */}
      <ConfettiTrigger />

      {/* 2. THE DEDICATED FULL-SCREEN BILLBOARD */}
      <div className="relative min-h-[90vh] flex flex-col justify-between billboard-bg overflow-hidden px-4 sm:px-8 lg:px-16 pt-8 pb-12 select-none">
        {/* Ambient background glow layers */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] bg-pink-600/15 rounded-full blur-[130px] pointer-events-none" />

        {/* Floating Balloons */}
        <div className="absolute top-14 left-[12%] animate-float-slow pointer-events-none z-10">
          <svg width="52" height="88" viewBox="0 0 58 96" fill="none">
            <ellipse cx="29" cy="32" rx="27" ry="32" fill="#22c55e" />
            <ellipse cx="21" cy="20" rx="9" ry="12" fill="#86efac" opacity="0.6" />
            <polygon points="26,62 32,62 29,67" fill="#16a34a" />
            <path d="M29 67 Q22 80, 29 95" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.7" />
          </svg>
        </div>

        <div className="absolute top-40 left-[8%] animate-float-gentle pointer-events-none z-10">
          <svg width="44" height="76" viewBox="0 0 48 84" fill="none">
            <ellipse cx="24" cy="26" rx="22" ry="26" fill="#ec4899" />
            <ellipse cx="18" cy="16" rx="7" ry="10" fill="#fbcfe8" opacity="0.6" />
            <polygon points="21,50 27,50 24,55" fill="#db2777" />
            <path d="M24 55 Q30 68, 24 82" stroke="#fbcfe8" strokeWidth="1.5" fill="none" opacity="0.7" />
          </svg>
        </div>

        <div className="absolute top-24 right-[10%] animate-float-slow pointer-events-none z-10 hidden sm:block">
          <svg width="46" height="80" viewBox="0 0 50 86" fill="none">
            <ellipse cx="25" cy="27" rx="23" ry="27" fill="#a855f7" />
            <ellipse cx="19" cy="17" rx="7" ry="10" fill="#e9d5ff" opacity="0.6" />
            <polygon points="22,52 28,52 25,56" fill="#9333ea" />
            <path d="M25 56 Q19 70, 25 84" stroke="#e9d5ff" strokeWidth="1.5" fill="none" opacity="0.7" />
          </svg>
        </div>

        {/* Billboard Container */}
        <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto pt-6">
          
          {/* Photo / Cake Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
            {photos.length > 0 ? (
              <div className="relative w-64 sm:w-80 aspect-[4/5] bg-white p-3.5 pb-8 rounded-3xl shadow-2xl rotate-[-2deg] border border-white/30">
                <div className="w-full h-[82%] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200/40">
                  <img
                    src={photos[0]}
                    alt={dedication.recipientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-xs font-black text-gray-800 tracking-wide uppercase">
                    🎂 Happy Birthday Beta!
                  </span>
                </div>
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-amber-200/80 backdrop-blur-sm -rotate-2 rounded-sm shadow-sm" />
              </div>
            ) : (
              /* Cake Illustration */
              <div className="relative w-60 sm:w-72 h-60 sm:h-72 flex items-center justify-center animate-pulse-subtle">
                <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_20px_35px_rgba(244,114,182,0.35)]">
                  <rect x="70" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
                  <ellipse cx="73" cy="52" rx="4" ry="7" fill="#facc15" className="animate-pulse" />
                  <rect x="97" y="50" width="6" height="36" rx="2" fill="#ec4899" />
                  <ellipse cx="100" cy="43" rx="4.5" ry="8" fill="#facc15" className="animate-pulse" />
                  <rect x="124" y="58" width="6" height="28" rx="2" fill="#a855f7" />
                  <ellipse cx="127" cy="52" rx="4" ry="7" fill="#facc15" className="animate-pulse" />
                  <rect x="50" y="86" width="100" height="28" rx="6" fill="#fbcfe8" />
                  <rect x="46" y="112" width="108" height="10" fill="#f43f5e" />
                  <rect x="44" y="122" width="112" height="36" rx="8" fill="#fed7aa" />
                  <ellipse cx="100" cy="162" rx="68" ry="8" fill="#e2e8f0" opacity="0.9" />
                </svg>
              </div>
            )}
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black tracking-wider uppercase bg-pink-500/20 text-pink-300 border border-pink-500/30 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-pink-400" />
                Official Birthday Billboard • {displayDate}
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-gray-100 tracking-tight leading-[1.15]">
                {headingText}
              </h2>
            </div>

            <div className="py-1">
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight name-gradient leading-[1.05] drop-shadow-2xl">
                {dedication.recipientName}
              </h1>
            </div>

            <div className="max-w-2xl bg-black/40 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-white/10 shadow-xl">
              <p className="text-sm sm:text-lg text-gray-200 leading-relaxed font-medium">
                “{dedication.message}”
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-bold text-gray-200 shadow-lg">
              <span className="text-pink-400">🪄</span>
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
            className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-white transition-colors"
          >
            ← View Today's Main Billboard
          </Link>
        </div>
      </div>

      {/* 3. PEER CARDS (OTHER CELEBRATIONS ON SAME DAY) */}
      {peers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-400" />
              Also Celebrating on {displayDate} ({peers.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {peers.map((item) => (
              <div
                key={item.id}
                className="bg-[#120c24] border border-white/10 rounded-2xl p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-white/10 mb-3">
                    <img
                      src={
                        item.photos?.[0] ||
                        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
                      }
                      alt={item.recipientName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-lg bg-black/80 text-[10px] font-black text-pink-300">
                      Rank #{item.ranking || 2}
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-white line-clamp-1">{item.recipientName}</h4>
                  <p className="text-xs font-semibold text-pink-300 mb-4 line-clamp-1">
                    {item.customHeading || item.headingTemplate}
                  </p>
                </div>
                <Link
                  href={`/d/${item.slug}`}
                  className="w-full py-2 bg-white/10 hover:bg-white/20 text-xs font-bold text-center text-white rounded-xl transition-colors block"
                >
                  View Billboard
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. CTA BANNER */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-[#120c24] border border-white/10 rounded-3xl p-8 sm:p-10 text-center space-y-4">
          <h3 className="text-2xl font-black text-white">
            Want to Dedicate a Billboard for Your Beta?
          </h3>
          <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
            Reserve a billboard screen for their birthday. Pick an affectionate title, write a message, and put them in the public spotlight.
          </p>
          <div className="pt-2">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-400 via-pink-400 to-purple-500 text-gray-950 font-black rounded-xl text-xs shadow-lg hover:scale-105 transition-all"
            >
              <Calendar className="w-4 h-4" />
              Book a Billboard Screen (From ₹99)
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
