import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import TodayBillboard from '@/components/TodayBillboard';
import {
  Sparkles,
  Flame,
  Calendar,
  Crown,
  ShieldCheck,
  Zap,
  ArrowRight,
  Smile,
  Award,
  HelpCircle,
} from 'lucide-react';
import { HEADING_TEMPLATES } from '@/lib/templates';

export const revalidate = 0; // Dynamic server rendering

export default async function HomePage() {
  const settings = await getAllSettings();
  const today = new Date().toISOString().split('T')[0];

  // Fetch approved dedications for today
  const todayDedicationsRaw = await prisma.booking.findMany({
    where: {
      birthdayDate: today,
      status: 'APPROVED',
    },
    orderBy: { ranking: 'asc' },
  });

  const todayDedications = todayDedicationsRaw.map((b) => {
    let photos: string[] = [];
    try {
      photos = JSON.parse(b.photos);
    } catch {}
    return {
      id: b.id,
      slug: b.slug,
      recipientName: b.recipientName,
      birthdayDate: b.birthdayDate,
      headingTemplate: b.headingTemplate,
      customHeading: b.customHeading,
      message: b.message,
      senderName: b.senderName,
      isAnonymous: b.isAnonymous,
      photos,
      ranking: b.ranking,
    };
  });

  // Fetch recent past dedications for Wall of Fame preview
  const pastDedicationsRaw = await prisma.booking.findMany({
    where: {
      status: 'APPROVED',
      birthdayDate: { lt: today },
    },
    take: 6,
    orderBy: [{ birthdayDate: 'desc' }, { ranking: 'asc' }],
  });

  const pastDedications = pastDedicationsRaw.map((b) => {
    let photos: string[] = [];
    try {
      photos = JSON.parse(b.photos);
    } catch {}
    return {
      id: b.id,
      slug: b.slug,
      recipientName: b.recipientName,
      birthdayDate: b.birthdayDate,
      headingTemplate: b.headingTemplate,
      customHeading: b.customHeading,
      message: b.message,
      photos,
      ranking: b.ranking,
    };
  });

  return (
    <div className="space-y-12 sm:space-y-20">
      {/* 1. Announcement Banner */}
      {settings.announcement_banner_enabled && (
        <div className="bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border-b border-amber-500/30 text-amber-200 text-xs sm:text-sm py-2.5 px-4 text-center font-medium flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{settings.announcement_banner}</span>
        </div>
      )}

      {/* 2. Hero Section */}
      <section className="relative pt-8 sm:pt-16 pb-12 overflow-hidden text-center max-w-5xl mx-auto px-4 sm:px-6">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/15 via-rose-500/15 to-purple-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative space-y-6">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-amber-500/10 to-rose-500/10 border border-amber-500/30 text-amber-400 shadow-sm">
            <Flame className="w-4 h-4 text-amber-400" />
            The Public Digital Birthday Billboard
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08]">
            {settings.hero_headline}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {settings.hero_subheadline}
          </p>

          {/* Quick Value Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-gray-300 pt-2 font-medium">
            <span className="flex items-center gap-1.5 bg-gray-900/80 px-3 py-1 rounded-full border border-gray-800">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              Only 5 Dedicated Spots Per Day
            </span>
            <span className="flex items-center gap-1.5 bg-gray-900/80 px-3 py-1 rounded-full border border-gray-800">
              <Zap className="w-3.5 h-3.5 text-rose-400" />
              Starting at just ₹{settings.price_inr}
            </span>
            <span className="flex items-center gap-1.5 bg-gray-900/80 px-3 py-1 rounded-full border border-gray-800">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              100% Direct UPI (0% Gateway Fees)
            </span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/book"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-400 via-rose-400 to-rose-500 text-gray-950 font-black text-base rounded-2xl shadow-xl shadow-rose-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5 text-gray-950" />
              Dedicate A Billboard Slot (₹{settings.price_inr})
            </Link>
            <a
              href="#billboard"
              className="w-full sm:w-auto px-6 py-4 bg-gray-900 hover:bg-gray-800 text-white font-bold text-sm rounded-2xl border border-gray-700 transition-colors flex items-center justify-center gap-2"
            >
              See Today's Billboard
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. The Interactive Today Billboard */}
      <TodayBillboard initialDate={today} initialDedications={todayDedications} />

      {/* 4. How It Works Section */}
      <section id="how-it-works" className="py-12 sm:py-20 bg-[#090b12] border-y border-gray-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <Smile className="w-3.5 h-3.5" />
              Simple 3-Step Process
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              How The Birthday Billboard Works
            </h2>
            <p className="text-sm text-gray-400">
              No complicated apps or accounts required. Setup your friend's public roast dedication in under 2 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-[#121522] border border-gray-800 rounded-3xl p-8 card-shadow relative">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-gray-950 font-black text-xl flex items-center justify-center mb-6 shadow-md">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Pick Date & Craft The Roast</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Choose their birthday date, pick a savage or hilarious roast heading template, write your personal message, and upload up to 4 photos.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-[#121522] border border-gray-800 rounded-3xl p-8 card-shadow relative">
              <div className="w-12 h-12 rounded-2xl bg-rose-400 text-gray-950 font-black text-xl flex items-center justify-center mb-6 shadow-md">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Pay ₹{settings.price_inr} via Direct UPI</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Scan the dynamic QR code from any UPI app (GPay, PhonePe, Paytm). Enter your 12-digit UTR to lock your reserved slot. Zero middleman fees!
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-[#121522] border border-gray-800 rounded-3xl p-8 card-shadow relative">
              <div className="w-12 h-12 rounded-2xl bg-purple-400 text-gray-950 font-black text-xl flex items-center justify-center mb-6 shadow-md">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Approved & Live On Their Birthday</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Our team reviews content within minutes. On their birthday, their dedication goes live on the billboard and gets a unique permanent link to share on WhatsApp!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Roast Templates Inspiration Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <h3 className="text-2xl sm:text-3xl font-black text-white">
            Pre-made Roast Headlines
          </h3>
          <p className="text-xs sm:text-sm text-gray-400">
            Pick from our ready-made savage titles or write your own custom inside joke!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HEADING_TEMPLATES.slice(0, 6).map((t) => (
            <div
              key={t.id}
              className="bg-[#111420] border border-gray-800/80 rounded-2xl p-4 flex flex-col justify-between"
            >
              <div className="space-y-1.5 mb-3">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-gray-800 text-amber-400 inline-block">
                  {t.badge}
                </span>
                <h4 className="text-sm font-bold text-white">{t.label}</h4>
                <p className="text-xs text-gray-400">{t.description}</p>
              </div>
              <Link
                href={`/book?template=${t.id}`}
                className="text-[11px] font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1 self-start"
              >
                Use this roast headline <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Previous Dedications / Wall of Fame Teaser */}
      {pastDedications.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-2">
                <Award className="w-3.5 h-3.5" />
                Wall of Fame
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Recent Public Billboard Celebrations
              </h3>
              <p className="text-xs sm:text-sm text-gray-400">
                Browse hilarious tributes that made their friend's birthday unforgettable.
              </p>
            </div>
            <Link
              href="/archive"
              className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
            >
              Browse Full Wall of Fame Archive <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastDedications.map((d) => (
              <div
                key={d.id}
                className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-gray-800 mb-3">
                    <img
                      src={d.photos?.[0] || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'}
                      alt={d.recipientName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-gray-950/80 text-[10px] font-bold text-amber-300">
                      {new Date(d.birthdayDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-white line-clamp-1">{d.recipientName}</h4>
                  <p className="text-xs font-semibold text-rose-300 mb-2 line-clamp-1">
                    {d.customHeading || d.headingTemplate}
                  </p>
                  <p className="text-xs text-gray-400 line-clamp-2 italic mb-4 leading-relaxed">
                    "{d.message}"
                  </p>
                </div>
                <Link
                  href={`/d/${d.slug}`}
                  className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-xs font-bold text-center text-white rounded-xl transition-colors block"
                >
                  View Dedication Page
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. Bottom Booking CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 rounded-3xl p-8 sm:p-14 text-center text-gray-950 card-shadow relative overflow-hidden">
          <div className="relative space-y-4 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-black/20 text-white">
              Limited 5 Spots Per Date
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-gray-950 tracking-tight leading-tight">
              Ready to Give Your Friend The Spotlight They Deserve?
            </h2>
            <p className="text-sm sm:text-base font-medium text-gray-900 leading-relaxed">
              Bookings are on a first-come, first-served basis. The first person to reserve gets the #1 Spotlight Crown for that date!
            </p>
            <div className="pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gray-950 hover:bg-gray-900 text-white font-black text-base rounded-2xl shadow-xl transition-all hover:scale-105"
              >
                <Calendar className="w-5 h-5 text-amber-400" />
                Book A Birthday Billboard Now (₹{settings.price_inr})
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
