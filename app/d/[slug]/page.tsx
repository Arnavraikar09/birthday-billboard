import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import ConfettiTrigger from '@/components/ConfettiTrigger';
import {
  Crown,
  Sparkles,
  Heart,
  Share2,
  Flag,
  Calendar,
  ChevronRight,
  Award,
  ArrowRight,
} from 'lucide-react';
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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-12">
      {/* 1. Confetti cannon on page load */}
      <ConfettiTrigger />

      {/* 2. Top Billboard Crown Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-500/30 rounded-2xl p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-gray-950 flex items-center justify-center font-black">
            <Crown className="w-5 h-5 fill-gray-950" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Official Birthday Billboard Dedication
            </span>
            <div className="text-sm font-black text-white">
              Billboard Rank #{dedication.ranking || 1} • {displayDate}
            </div>
          </div>
        </div>

        <Link
          href="/#billboard"
          className="text-xs font-semibold text-gray-300 hover:text-white flex items-center gap-1"
        >
          View Today's Wall <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
        </Link>
      </div>

      {/* 3. Main Dedication Showcase Card */}
      <div className="bg-[#121524] border-2 border-amber-500/40 rounded-3xl p-6 sm:p-10 card-shadow-gold relative overflow-hidden space-y-8">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header: Name & Roast Title */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-block px-4 py-1.5 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-300 font-extrabold text-xs sm:text-sm uppercase tracking-wide">
            {dedication.customHeading || dedication.headingTemplate}
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            {dedication.recipientName}
          </h1>
          <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">
            🎂 Official Birthday Celebration: {displayDate}
          </p>
        </div>

        {/* Photo Gallery */}
        {photos.length > 0 && (
          <div className="space-y-4">
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-gray-900 border-2 border-amber-400/30 shadow-2xl">
              <img
                src={photos[0]}
                alt={dedication.recipientName}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-xs font-bold text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Featured Photo
              </div>
            </div>

            {/* Thumbnail Gallery if multiple photos */}
            {photos.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {photos.slice(1).map((url, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-video rounded-xl overflow-hidden border border-gray-800 bg-gray-900"
                  >
                    <img
                      src={url}
                      alt={`Photo ${idx + 2}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Message Card */}
        <div className="bg-[#0b0d16] rounded-2xl p-6 sm:p-8 border border-gray-800/80 text-center space-y-4">
          <p className="text-base sm:text-xl text-gray-100 font-medium leading-relaxed italic">
            "{dedication.message}"
          </p>

          <div className="pt-2 flex items-center justify-center gap-2 text-xs text-gray-400">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>
              Dedicated by{' '}
              <strong className="text-amber-400 font-bold">
                {dedication.isAnonymous ? 'A Secret Admirer' : dedication.senderName || 'A Close Friend'}
              </strong>
            </span>
          </div>
        </div>

        {/* Viral Share & Report Toolbars */}
        <ShareModalClientWrapper
          bookingId={dedication.id}
          recipientName={dedication.recipientName}
          heading={dedication.customHeading || dedication.headingTemplate}
          url={`/d/${dedication.slug}`}
        />
      </div>

      {/* 4. Other Dedications for the Same Day */}
      {peers.length > 0 && (
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-400" />
              Other Dedications on {displayDate} ({peers.length})
            </h3>
            <span className="text-xs text-gray-400">Billboard Spots #2 to #5</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {peers.map((item) => (
              <div
                key={item.id}
                className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-gray-800 mb-3">
                    <img
                      src={item.photos?.[0] || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'}
                      alt={item.recipientName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-lg bg-gray-950/80 text-[10px] font-black text-amber-300">
                      Rank #{item.ranking || 2}
                    </div>
                  </div>
                  <h4 className="text-base font-bold text-white line-clamp-1">
                    {item.recipientName}
                  </h4>
                  <p className="text-xs font-semibold text-rose-300 mb-4 line-clamp-1">
                    {item.customHeading || item.headingTemplate}
                  </p>
                </div>
                <Link
                  href={`/d/${item.slug}`}
                  className="w-full py-2 bg-gray-800 hover:bg-gray-700 text-xs font-bold text-center text-white rounded-xl transition-colors block"
                >
                  View Billboard
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. "Create Your Own" CTA Banner */}
      <div className="bg-[#121524] border border-gray-800 rounded-3xl p-8 sm:p-10 text-center space-y-4 card-shadow">
        <h3 className="text-2xl font-black text-white">
          Want to Roast Your Friend on Their Birthday?
        </h3>
        <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
          Book a public digital billboard spot for their birthday. Pick a roast title, write a message, and give them a birthday greeting they'll never forget.
        </p>
        <div className="pt-2">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-400 via-rose-400 to-rose-500 text-gray-950 font-black rounded-xl text-xs shadow-lg hover:scale-105 transition-all"
          >
            <Calendar className="w-4 h-4" />
            Book a Birthday Dedication (From ₹99)
          </Link>
        </div>
      </div>
    </div>
  );
}
