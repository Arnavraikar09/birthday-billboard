import React from 'react';
import { getTodayBillboardDedication } from '@/lib/booking-service';
import BillboardHero from '@/components/BillboardHero';
import DateAvailabilityPicker from '@/components/DateAvailabilityPicker';
import { Calendar, Sparkles, ShieldCheck, Heart } from 'lucide-react';

export const revalidate = 0; // Dynamic server check for real-time billboard dedication in IST

export default async function HomePage() {
  // Fetch today's single verified dedication in IST
  const todayDedicationRaw = await getTodayBillboardDedication();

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
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      {/* 1. FRONT SCREEN: FULL BILLBOARD SHOWCASING TODAY'S DEDICATION */}
      <BillboardHero dedication={todayDedication} priceInr={75} />

      {/* 2. STEP 1 & 2: HOMEPAGE DATE SELECTION & AVAILABILITY CHECK */}
      <section id="select-date" className="relative z-20 max-w-3xl mx-auto px-4 sm:px-6 pt-4 pb-20 sm:pb-28">
        <div className="bg-[#0a051d]/85 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/30">
              <Sparkles className="w-3.5 h-3.5 text-[#c4b5ef]" />
              Book the Birthday Billboard • ₹75
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Reserve a Takeover Date
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Give your friend an unforgettable birthday shoutout. Only 1 person takes over the entire website billboard per calendar date.
              Bookings are open exclusively for <strong>Tomorrow</strong> and the <strong>Day After Tomorrow</strong> (IST).
            </p>
          </div>

          {/* Interactive Date Availability Checker */}
          <DateAvailabilityPicker isInlineForm={false} />

          {/* Core Guarantees & Transparency */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400 font-semibold">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Exclusive Single Takeover
            </span>
            <span>•</span>
            <span>Direct Bank UPI (₹75)</span>
            <span>•</span>
            <span>10-Minute Hold Window</span>
          </div>
        </div>
      </section>
    </div>
  );
}
