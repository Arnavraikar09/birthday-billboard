'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Crown, Sparkles, Heart, Share2, Calendar, ChevronRight, Award, AlertCircle } from 'lucide-react';
import ShareModal from './ShareModal';

interface DedicationItem {
  id: string;
  slug: string;
  recipientName: string;
  birthdayDate: string;
  headingTemplate: string;
  customHeading?: string | null;
  message: string;
  senderName?: string | null;
  isAnonymous: boolean;
  photos: string[];
  ranking?: number | null;
}

interface TodayBillboardProps {
  initialDate: string;
  initialDedications: DedicationItem[];
}

export default function TodayBillboard({ initialDate, initialDedications }: TodayBillboardProps) {
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [dedications, setDedications] = useState<DedicationItem[]>(initialDedications);
  const [loading, setLoading] = useState(false);
  const [shareData, setShareData] = useState<{ url: string; name: string; heading: string } | null>(null);

  // When date changes, fetch approved dedications for that date
  const fetchDedications = async (date: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings/public-billboard?date=${date}`);
      if (res.ok) {
        const data = await res.json();
        setDedications(data.dedications || []);
      }
    } catch (err) {
      console.error('Failed to load billboard date:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDateChange = (newDate: string) => {
    setSelectedDate(newDate);
    fetchDedications(newDate);
  };

  // Sort dedications by ranking
  const sorted = [...dedications].sort((a, b) => (a.ranking || 99) - (b.ranking || 99));
  const spotlight = sorted.find((d) => d.ranking === 1) || sorted[0];
  const otherDedications = sorted.filter((d) => d.id !== spotlight?.id);

  return (
    <section id="billboard" className="py-12 sm:py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Date Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-gray-800">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Live Birthday Billboard
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Today's Birthday Wall of Honor
            </h2>
            <p className="text-sm text-gray-400 mt-1">
              Top 5 public dedications approved for this date. Spot #1 holds the Golden Crown!
            </p>
          </div>

          {/* Date Selector */}
          <div className="flex items-center gap-2 bg-gray-900 border border-gray-700 rounded-2xl p-1.5 self-start sm:self-auto">
            <Calendar className="w-4 h-4 text-amber-400 ml-2" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => handleDateChange(e.target.value)}
              className="bg-transparent text-sm font-semibold text-white focus:outline-none pr-3 py-1 cursor-pointer"
            />
          </div>
        </div>

        {loading ? (
          <div className="py-24 text-center">
            <div className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-gray-400">Loading billboard for {selectedDate}...</p>
          </div>
        ) : dedications.length === 0 ? (
          /* Empty Billboard State */
          <div className="bg-[#121520] border-2 border-dashed border-gray-800 rounded-3xl p-10 sm:p-16 text-center max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
              <Crown className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-white mb-2">
              No Billboard Dedications For {new Date(selectedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} Yet!
            </h3>
            <p className="text-sm text-gray-400 mb-6 max-w-md mx-auto leading-relaxed">
              The #1 Crown Spotlight for this date is currently wide open. Claim the prime billboard spot for your best friend right now!
            </p>
            <Link
              href={`/book?date=${selectedDate}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-400 to-rose-400 text-gray-950 font-black rounded-xl text-sm shadow-lg shadow-rose-500/20 hover:scale-105 transition-all"
            >
              <Crown className="w-4 h-4" />
              Claim Spot #1 For This Date
            </Link>
          </div>
        ) : (
          <div className="space-y-12">
            {/* 1. SPOTLIGHT #1 CROWN BILLBOARD */}
            {spotlight && (
              <div className="relative bg-gradient-to-b from-[#1b1e2e] to-[#121420] border-2 border-amber-500/50 rounded-3xl p-6 sm:p-10 card-shadow-gold overflow-hidden">
                {/* Decorative background glow */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
                  {/* Photo Column */}
                  <div className="w-full lg:w-5/12 shrink-0">
                    <div className="relative aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden bg-gray-900 border-2 border-amber-400/40 shadow-xl group">
                      <img
                        src={spotlight.photos?.[0] || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
                        alt={spotlight.recipientName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {/* Spotlight Crown Badge */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 text-gray-950 font-black text-xs uppercase tracking-wider shadow-lg">
                        <Crown className="w-4 h-4 fill-gray-950" />
                        #1 Spotlight Crown
                      </div>

                      {/* Photo count pill */}
                      {spotlight.photos?.length > 1 && (
                        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-xs font-bold text-white">
                          +{spotlight.photos.length - 1} more photos
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="w-full lg:w-7/12 space-y-5">
                    <div>
                      <div className="inline-block px-3 py-1 rounded-lg bg-rose-500/20 border border-rose-500/30 text-rose-300 font-extrabold text-xs sm:text-sm uppercase tracking-wide mb-2">
                        {spotlight.customHeading || spotlight.headingTemplate}
                      </div>
                      <h3 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                        {spotlight.recipientName}
                      </h3>
                      <p className="text-xs text-amber-400 font-bold mt-1">
                        🎂 Official Birthday: {new Date(spotlight.birthdayDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>

                    {/* Roast message block */}
                    <div className="bg-[#0c0e17] rounded-2xl p-5 sm:p-6 border border-gray-800">
                      <p className="text-sm sm:text-base text-gray-200 leading-relaxed italic">
                        "{spotlight.message}"
                      </p>
                    </div>

                    {/* Sender credit & CTA buttons */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                        <span>
                          Dedicated by{' '}
                          <strong className="text-white">
                            {spotlight.isAnonymous ? 'A Secret Admirer' : spotlight.senderName || 'A Close Friend'}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            setShareData({
                              url: `/d/${spotlight.slug}`,
                              name: spotlight.recipientName,
                              heading: spotlight.customHeading || spotlight.headingTemplate,
                            })
                          }
                          className="flex items-center gap-1.5 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-xs font-bold text-white rounded-xl transition-all"
                        >
                          <Share2 className="w-3.5 h-3.5 text-amber-400" />
                          Share
                        </button>
                        <Link
                          href={`/d/${spotlight.slug}`}
                          className="flex items-center gap-1 px-4 py-2 bg-gradient-to-r from-amber-400 to-rose-400 text-gray-950 text-xs font-black rounded-xl shadow hover:scale-105 transition-all"
                        >
                          Full Dedication Page
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. OTHER DEDICATIONS (#2 TO #5) */}
            {otherDedications.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xl font-black text-white flex items-center gap-2">
                    <Award className="w-5 h-5 text-purple-400" />
                    Also Celebrating on This Date ({otherDedications.length})
                  </h4>
                  <span className="text-xs text-gray-400">Ranked #2 through #5</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {otherDedications.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#131624] border border-gray-800 hover:border-gray-700 rounded-2xl p-4 card-shadow flex flex-col justify-between group transition-all"
                    >
                      <div>
                        {/* Thumbnail */}
                        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-gray-800 mb-3">
                          <img
                            src={item.photos?.[0] || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'}
                            alt={item.recipientName}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute top-2 left-2 px-2.5 py-1 rounded-lg bg-gray-950/80 backdrop-blur-md border border-white/10 text-[10px] font-black text-amber-300">
                            #{item.ranking || 2} Billboard Card
                          </div>
                        </div>

                        {/* Title */}
                        <div className="space-y-1 mb-2">
                          <h5 className="text-base font-black text-white line-clamp-1">
                            {item.recipientName}
                          </h5>
                          <p className="text-[11px] font-bold text-rose-300 line-clamp-1">
                            {item.customHeading || item.headingTemplate}
                          </p>
                        </div>

                        {/* Message preview */}
                        <p className="text-xs text-gray-400 line-clamp-3 italic mb-4 leading-relaxed">
                          "{item.message}"
                        </p>
                      </div>

                      <div className="pt-3 border-t border-gray-800/80 flex items-center justify-between">
                        <span className="text-[10px] text-gray-400 truncate max-w-[110px]">
                          By {item.isAnonymous ? 'Secret Admirer' : item.senderName || 'Friend'}
                        </span>
                        <Link
                          href={`/d/${item.slug}`}
                          className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-0.5"
                        >
                          View <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Share Modal */}
      {shareData && (
        <ShareModal
          isOpen={Boolean(shareData)}
          onClose={() => setShareData(null)}
          url={shareData.url}
          recipientName={shareData.name}
          heading={shareData.heading}
        />
      )}
    </section>
  );
}
