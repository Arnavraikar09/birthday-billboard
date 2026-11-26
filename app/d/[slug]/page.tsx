import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import ConfettiTrigger from '@/components/ConfettiTrigger';
import { PartyPopper, Calendar, ArrowRight, Lock } from 'lucide-react';
import ShareModalClientWrapper from './ShareModalClientWrapper';
import MemeticStickers from '@/components/MemeticStickers';
import BirthdayCakeGraphic from '@/components/BirthdayCakeGraphic';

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

  const displayDate = new Date(dedication.birthdayDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const senderText = dedication.isAnonymous
    ? 'A Secret Admirer'
    : dedication.senderName || 'Vijay';

  const headingText =
    dedication.customHeading ||
    dedication.headingTemplate ||
    'the biggest beta';

  return (
    <div className="min-h-screen text-white relative w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      {/* 1. Confetti cannon on page load */}
      <ConfettiTrigger />

      {/* 2. THE DEDICATED FULL-SCREEN BILLBOARD (EXACT REFERENCE STYLING) */}
      <div className="relative min-h-[92vh] flex flex-col justify-between bg-transparent overflow-hidden px-4 sm:px-8 lg:px-14 pt-8 pb-12 select-none">
        {/* Stage Glow Behind Cake */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[12%] sm:left-[18%] top-[20%] w-[380px] sm:w-[500px] h-[380px] sm:h-[500px] rounded-[50%] stage-glow-spot blur-[70px] sm:blur-[100px] transform-gpu -z-10"
        />

        {/* Vignette Overlay (fading smoothly at bottom) */}
        <div className="pointer-events-none absolute inset-0 stage-vignette -z-10 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]" />

        {/* Real Memetic Stickers, Balloons & Confetti */}
        <MemeticStickers />

        {/* Billboard Container */}
        <div className="relative z-20 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center my-auto">
          
          {/* 3D Animated Birthday Cake Column */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center">
            <div className="flex flex-col items-center">
              <BirthdayCakeGraphic />
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-3 sm:space-y-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/70 mb-2">
                <PartyPopper className="w-3.5 h-3.5 text-[#c4b5ef]" />
                Exclusive Birthday Billboard • {displayDate}
              </span>
              <p className="font-cabinet text-[clamp(2.1rem,7.2vw,3.4rem)] lg:text-[clamp(2.8rem,4.8vw,5rem)] font-extrabold leading-[1.05] tracking-tight uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] headline-lodu-gradient">
                Happy birthday to {headingText}
              </p>
            </div>

            <p className="font-cabinet text-[clamp(2.625rem,12.075vw,4.725rem)] sm:text-[clamp(3.4rem,13vw,5.6rem)] lg:text-[clamp(4.8rem,8.8vw,9.5rem)] font-black leading-[0.98] tracking-tight name-lodu-gradient py-1 uppercase break-words max-w-full">
              {dedication.recipientName}
            </p>

            <blockquote className="font-helvetica mx-auto lg:mx-0 max-w-[54ch] text-[clamp(0.95rem,1.9vw,1.15rem)] lg:text-[clamp(1.1rem,1.6vw,1.6rem)] leading-snug text-white/80 font-normal">
              <span aria-hidden="true" className="mr-0.5 text-white/25">“</span>
              {dedication.message}
              <span aria-hidden="true" className="ml-0.5 text-white/25">”</span>
            </blockquote>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 -mt-3.5 sm:-mt-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] text-white/70">
                <PartyPopper className="w-3.5 h-3.5 text-[#c4b5ef]" />
                WISHED BY {senderText}
              </span>
            </div>

            {/* Social Share & Report Toolbar */}
            <div className="pt-1 max-w-xl">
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
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white/40 hover:text-white transition-colors"
          >
            ← View Today's Main Billboard
          </Link>
        </div>
      </div>

      {/* 3. SOLID CTA BANNER */}
      <section className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <h3 className="text-2xl sm:text-3xl font-bold text-white font-display">
            Want to Dedicate a Billboard for Your Beta?
          </h3>
          <p className="text-xs sm:text-sm text-white/70 max-w-md mx-auto leading-relaxed">
            Reserve their birthday on the official billboard. Only 1 person takes over the entire website for the day.
          </p>
          <div className="pt-2">
            <Link
              href="/book"
              prefetch={true}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 sm:px-9 py-4 bg-white hover:bg-slate-100 text-gray-950 font-black rounded-xl sm:rounded-2xl text-xs sm:text-sm shadow-[0_10px_25px_rgba(0,0,0,0.7),0_0_25px_rgba(255,255,255,0.25)] border border-white transition-all whitespace-nowrap min-h-[50px]"
            >
              <Calendar className="w-4 h-4 text-gray-950 shrink-0" />
              <span className="whitespace-nowrap">Book a Billboard Date (₹75)</span>
              <ArrowRight className="w-4 h-4 text-gray-950 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
