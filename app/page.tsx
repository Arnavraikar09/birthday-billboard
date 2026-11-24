import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import BillboardHero from '@/components/BillboardHero';
import {
  Calendar,
  Lock,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export const revalidate = 10; // High-performance edge/server static revalidation (serves instant HTML in <5ms)

export default async function HomePage() {
  const settings = await getAllSettings();
  const today = new Date().toISOString().split('T')[0];

  // Fetch today's single exclusive approved dedication
  const todayDedicationRaw = await prisma.booking.findFirst({
    where: {
      birthdayDate: today,
      status: 'APPROVED',
    },
    orderBy: { ranking: 'asc' },
  });

  let todayDedication = null;
  if (todayDedicationRaw) {
    todayDedication = {
      id: todayDedicationRaw.id,
      slug: todayDedicationRaw.slug,
      recipientName: todayDedicationRaw.recipientName,
      birthdayDate: todayDedicationRaw.birthdayDate,
      headingTemplate: todayDedicationRaw.headingTemplate,
      customHeading: todayDedicationRaw.customHeading,
      message: todayDedicationRaw.message,
      senderName: todayDedicationRaw.senderName,
      isAnonymous: todayDedicationRaw.isAnonymous,
    };
  }

  return (
    <div className="relative text-white min-h-screen w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background: stays pinned on GPU with 0 scroll repaints */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      {/* 1. FRONT SCREEN: FULL 100VH BILLBOARD (NO HEADER, SEAMLESS NIGHTLIFE GRADIENT) */}
      <BillboardHero dedication={todayDedication} priceInr={75} />

      {/* 2. CONTENT BELOW AFTER SCROLLING */}
      <div id="explore-more" className="relative z-20 space-y-16 sm:space-y-24 pt-16 sm:pt-20 pb-20 sm:pb-28 overflow-hidden max-w-full">
        {/* Soft atmospheric lilac glow pool for the lower scrollable section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-10 w-[280px] sm:w-[500px] lg:w-[700px] h-[350px] sm:h-[450px] rounded-full bg-gradient-to-br from-[#c4b5ef]/20 via-[#7c54d5]/15 to-transparent blur-[120px] transform-gpu -z-10"
        />

        {/* BOTTOM CALL TO ACTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6">
            <div className="space-y-3 max-w-xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/30">
                <Lock className="w-3.5 h-3.5 text-purple-300" />
                100% Exclusive Single Day Takeover
              </span>
              <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                Ready to Book a Date for Your Beta?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Don't send boring birthday cards. Reserve the entire website billboard for your best friend for just ₹75.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/book"
                prefetch={true}
                className="group inline-flex items-center justify-center gap-2.5 sm:gap-3.5 w-full sm:w-auto min-h-[52px] px-8 sm:px-12 py-4 sm:py-4.5 bg-white hover:bg-slate-100 active:scale-[0.98] text-gray-950 font-black text-sm sm:text-base md:text-lg rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.75),0_0_30px_rgba(255,255,255,0.28)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.85),0_0_45px_rgba(255,255,255,0.45)] transition-all border border-white whitespace-nowrap"
              >
                <Calendar className="w-5 h-5 text-gray-950 shrink-0" />
                <span className="tracking-wide text-gray-950 whitespace-nowrap">Put Your Beta — ₹75</span>
                <ArrowRight className="w-5 h-5 text-gray-950 shrink-0 group-hover:translate-x-1.5 transition-transform" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400 font-semibold pt-2">
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle className="w-3.5 h-3.5" />
                Direct Bank UPI
              </span>
              <span>•</span>
              <span>10-Minute Hold Window</span>
              <span>•</span>
              <span>Permanent Shareable Link</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
