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

export const revalidate = 0; // Dynamic server rendering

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
    let photos: string[] = [];
    try {
      photos = JSON.parse(todayDedicationRaw.photos);
    } catch {}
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
      photos,
    };
  }

  return (
    <div className="bg-[#010308]">
      {/* 1. FRONT SCREEN: FULL 100VH BILLBOARD (NO HEADER, SEAMLESS NIGHTLIFE GRADIENT) */}
      <BillboardHero dedication={todayDedication} priceInr={75} />

      {/* 2. CONTENT BELOW AFTER SCROLLING */}
      <div id="explore-more" className="space-y-16 sm:space-y-24 pt-12">
        {/* BOTTOM CALL TO ACTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
          <div className="bg-[#060c21] border border-blue-500/30 rounded-3xl p-8 sm:p-12 text-center text-white relative overflow-hidden shadow-2xl space-y-6">
            <div className="space-y-3 max-w-xl mx-auto">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
                <Lock className="w-3.5 h-3.5" />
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
                className="group inline-flex items-center justify-center gap-2.5 sm:gap-3.5 px-8 sm:px-12 py-3.5 sm:py-4.5 bg-white hover:bg-slate-100 active:scale-[0.98] text-gray-950 font-black text-sm sm:text-base md:text-lg rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.75),0_0_30px_rgba(255,255,255,0.28)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.85),0_0_45px_rgba(255,255,255,0.45)] transition-all border border-white whitespace-nowrap"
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
