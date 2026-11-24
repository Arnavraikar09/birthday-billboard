import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import BillboardHero from '@/components/BillboardHero';
import {
  Sparkles,
  Calendar,
  Lock,
  ArrowRight,
  Smile,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
} from 'lucide-react';

export const revalidate = 0; // Dynamic server rendering

const FAQS = [
  {
    q: 'What is Happy Birthday Beta?',
    a: 'It is an exclusive digital billboard where friends can dedicate an entire day on the website to celebrate their best friend ("beta") on their birthday.',
  },
  {
    q: 'How many people can be on the billboard each day?',
    a: 'Strictly 1 person per calendar date. Unlike greeting services that stuff dozens of people on a single page, our platform gives your Beta 100% exclusive takeover of the entire screen for the entire day.',
  },
  {
    q: 'How much does it cost?',
    a: 'It is a flat fee of ₹75 per birthday date. There are zero subscription charges, platform markups, or payment gateway percentage deductions.',
  },
  {
    q: 'How does direct UPI payment work?',
    a: 'Simply scan the dynamic QR code using Google Pay, PhonePe, Paytm, or BHIM, transfer ₹75, and enter your 12-digit UPI UTR transaction reference number from your receipt to lock your date.',
  },
];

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
        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-16 bg-[#030717] border-y border-blue-900/40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-14 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
                <Smile className="w-3.5 h-3.5 text-blue-400" />
                Simple & Exclusive
              </div>
              <h3 className="text-3xl sm:text-4xl font-black text-white">
                How the Billboard Works
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Only 1 person takes over the entire website for their birthday. No crowded carousels.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#070f26] border border-blue-900/40 rounded-3xl p-8 space-y-4 shadow-lg">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-xl flex items-center justify-center">
                  1
                </div>
                <h4 className="text-lg font-bold text-white">Pick a Free Birthday Date</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Check our live calendar. Each date is strictly reserved for only 1 person. First to book locks the day.
                </p>
              </div>

              <div className="bg-[#070f26] border border-blue-900/40 rounded-3xl p-8 space-y-4 shadow-lg">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-xl flex items-center justify-center">
                  2
                </div>
                <h4 className="text-lg font-bold text-white">Direct UPI Payment (₹75)</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Scan the dynamic QR code directly from GPay, PhonePe, or Paytm. Submit the 12-digit UTR to lock your reservation. 0% gateway fees!
                </p>
              </div>

              <div className="bg-[#070f26] border border-blue-900/40 rounded-3xl p-8 space-y-4 shadow-lg">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black text-xl flex items-center justify-center">
                  3
                </div>
                <h4 className="text-lg font-bold text-white">Entire Billboard Takes Over</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  On their birthday, their full billboard goes live on the front page with a permanent link to share on WhatsApp!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
              <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
              Help & Answers
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className="bg-[#070f26] border border-blue-900/40 rounded-2xl p-6 space-y-2 shadow-lg"
              >
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <span className="text-cyan-400">Q.</span> {faq.q}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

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
