import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import BillboardHero from '@/components/BillboardHero';
import {
  Sparkles,
  Calendar,
  Crown,
  ShieldCheck,
  Zap,
  ArrowRight,
  Smile,
  Award,
  ChevronRight,
  Heart,
  Cake,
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

  // Spotlight #1 (Crown) dedication for today
  const spotlight = todayDedications.find((d) => d.ranking === 1) || todayDedications[0] || null;
  const otherDedications = todayDedications.filter((d) => d.id !== spotlight?.id);

  // Recent approved dedications for the Wall of Fame section
  const pastDedicationsRaw = await prisma.booking.findMany({
    where: {
      status: 'APPROVED',
      birthdayDate: { lte: today },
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
      senderName: b.senderName,
      isAnonymous: b.isAnonymous,
      photos,
      ranking: b.ranking,
    };
  });

  return (
    <div className="space-y-16 sm:space-y-24 bg-[#080612]">
      {/* 1. TOP ANNOUNCEMENT BANNER */}
      {settings.announcement_banner_enabled && (
        <div className="bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-amber-500/20 border-b border-pink-500/30 text-pink-200 text-xs sm:text-sm py-2 px-4 text-center font-bold flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-pink-400 shrink-0" />
          <span>{settings.announcement_banner}</span>
        </div>
      )}

      {/* 2. THE FRONT PAGE IS THE BILLBOARD ITSELF */}
      <BillboardHero dedication={spotlight} priceInr={settings.price_inr} />

      {/* 3. OTHER DEDICATIONS ON TODAY'S BILLBOARD (SLOTS #2 TO #5) */}
      <section id="billboard-details" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/10 text-purple-300 border border-purple-500/20 mb-2">
              <Award className="w-3.5 h-3.5" />
              Today's Other Celebrations
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Also Celebrating on the Billboard Today
            </h3>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Slots #2 through #5 on today's billboard.
            </p>
          </div>

          <Link
            href="/book"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold text-xs rounded-xl shadow self-start sm:self-auto"
          >
            <Calendar className="w-4 h-4" />
            Book a Billboard Slot
          </Link>
        </div>

        {otherDedications.length === 0 ? (
          <div className="bg-[#100b1e] border border-dashed border-white/10 rounded-3xl p-8 text-center max-w-xl mx-auto space-y-3">
            <Cake className="w-10 h-10 text-pink-400 mx-auto" />
            <h4 className="text-lg font-bold text-white">Slots #2 to #5 are Available for Today!</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Want your friend on today's live billboard alongside the spotlight? Book a slot right now and get published instantly!
            </p>
            <Link
              href="/book"
              className="inline-block px-5 py-2.5 bg-pink-500 hover:bg-pink-400 text-white font-bold text-xs rounded-xl"
            >
              Claim a Slot for Today (₹{settings.price_inr})
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherDedications.map((item) => (
              <div
                key={item.id}
                className="bg-[#120c24] border border-white/10 hover:border-pink-500/40 rounded-2xl p-4 flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-white/10 mb-3">
                    <img
                      src={
                        item.photos?.[0] ||
                        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
                      }
                      alt={item.recipientName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-[10px] font-black text-pink-300">
                      #{item.ranking || 2} Billboard Card
                    </div>
                  </div>

                  <div className="space-y-1 mb-2">
                    <h4 className="text-base font-black text-white line-clamp-1">
                      {item.recipientName}
                    </h4>
                    <p className="text-[11px] font-bold text-pink-300 line-clamp-1">
                      {item.customHeading || item.headingTemplate}
                    </p>
                  </div>

                  <p className="text-xs text-gray-300 line-clamp-3 italic mb-4 leading-relaxed">
                    "{item.message}"
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-gray-400 truncate max-w-[110px]">
                    Wished by {item.isAnonymous ? 'Secret Admirer' : item.senderName || 'Friend'}
                  </span>
                  <Link
                    href={`/d/${item.slug}`}
                    className="font-bold text-pink-400 hover:text-pink-300 flex items-center gap-0.5"
                  >
                    View <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="py-16 bg-[#0e081c] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-pink-500/10 text-pink-400 border border-pink-500/20">
              <Smile className="w-3.5 h-3.5" />
              Simple & Hassle-free
            </div>
            <h3 className="text-3xl sm:text-4xl font-black text-white">
              How to Book a Billboard for Your Beta
            </h3>
            <p className="text-xs sm:text-sm text-gray-400">
              In less than 2 minutes, put your friend in the public spotlight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#140d29] border border-white/10 rounded-3xl p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-gray-950 font-black text-xl flex items-center justify-center">
                1
              </div>
              <h4 className="text-lg font-bold text-white">Pick Birthday & Name Your Beta</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Choose their birthday date, pick an affectionate title like "Today is the birthday of my beta", write your message, and upload photos.
              </p>
            </div>

            <div className="bg-[#140d29] border border-white/10 rounded-3xl p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-400 text-gray-950 font-black text-xl flex items-center justify-center">
                2
              </div>
              <h4 className="text-lg font-bold text-white">Direct UPI Payment (₹{settings.price_inr})</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Scan the dynamic QR code directly from GPay, PhonePe, or Paytm. Submit the 12-digit UTR to lock your reservation. Zero platform fee!
              </p>
            </div>

            <div className="bg-[#140d29] border border-white/10 rounded-3xl p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-400 text-gray-950 font-black text-xl flex items-center justify-center">
                3
              </div>
              <h4 className="text-lg font-bold text-white">Go Viral on WhatsApp</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                On their birthday, their full-screen billboard goes live with a permanent unique link you can share directly to WhatsApp and group chats!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WALL OF FAME (RECENT DEDICATIONS) */}
      {pastDedications.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-pink-500/10 text-pink-400 border border-pink-500/20 mb-2">
                <Award className="w-3.5 h-3.5" />
                Wall of Fame
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Recent Public Billboard Celebrations
              </h3>
              <p className="text-xs sm:text-sm text-gray-400">
                Browse dedications that lit up the billboard for past birthdays.
              </p>
            </div>
            <Link
              href="/archive"
              className="text-xs font-bold text-pink-400 hover:text-pink-300 flex items-center gap-1"
            >
              Browse Full Archive <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastDedications.map((d) => (
              <div
                key={d.id}
                className="bg-[#120c24] border border-white/10 rounded-2xl p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-white/10 mb-3">
                    <img
                      src={
                        d.photos?.[0] ||
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
                      }
                      alt={d.recipientName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-black/80 text-[10px] font-bold text-amber-300">
                      {new Date(d.birthdayDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-white line-clamp-1">{d.recipientName}</h4>
                  <p className="text-xs font-semibold text-pink-300 mb-2 line-clamp-1">
                    {d.customHeading || d.headingTemplate}
                  </p>
                  <p className="text-xs text-gray-300 line-clamp-2 italic mb-4 leading-relaxed">
                    "{d.message}"
                  </p>
                </div>
                <Link
                  href={`/d/${d.slug}`}
                  className="w-full py-2 bg-white/10 hover:bg-white/20 text-xs font-bold text-center text-white rounded-xl transition-colors block"
                >
                  View Dedication
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. BIG CALL TO ACTION BANNER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-8">
        <div className="bg-gradient-to-r from-purple-900/60 via-pink-900/60 to-amber-900/40 border border-pink-500/30 rounded-3xl p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="space-y-4 max-w-2xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white/10 text-pink-300 border border-white/20">
              Only 5 Slots Per Date
            </span>
            <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Ready to Dedicate the Billboard for Your Beta?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Don't send boring text messages. Reserve the public billboard for their birthday and make it truly unforgettable!
            </p>
            <div className="pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-400 via-pink-400 to-purple-500 text-gray-950 font-black text-sm sm:text-base rounded-2xl shadow-xl hover:scale-105 transition-all"
              >
                <Calendar className="w-5 h-5 text-gray-950" />
                Book This Billboard Now (₹{settings.price_inr})
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
