'use client';

import React from 'react';
import { Sparkles, Calendar, Cake } from 'lucide-react';

interface LivePreviewCardProps {
  recipientName: string;
  heading: string;
  message: string;
  senderName: string;
  isAnonymous: boolean;
  photos: string[];
  birthdayDate: string;
}

export default function LivePreviewCard({
  recipientName,
  heading,
  message,
  senderName,
  isAnonymous,
  photos,
  birthdayDate,
}: LivePreviewCardProps) {
  const displayPhotos = photos.length > 0 ? photos : [];

  const displayHeading =
    heading || 'birthday of my beta';

  return (
    <div className="w-full billboard-blue-bg border border-blue-500/30 rounded-3xl p-5 sm:p-6 card-shadow relative overflow-hidden text-white shadow-2xl">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-44 h-44 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Floating mini balloons */}
      <div className="absolute top-4 right-5 pointer-events-none opacity-80">
        <svg width="26" height="42" viewBox="0 0 58 96" fill="none">
          <ellipse cx="29" cy="32" rx="27" ry="32" fill="#22c55e" />
          <ellipse cx="21" cy="20" rx="9" ry="12" fill="#86efac" opacity="0.6" />
          <polygon points="26,62 32,62 29,67" fill="#16a34a" />
          <path d="M29 67 Q22 80, 29 95" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
          <Sparkles className="w-3 h-3 text-blue-400" />
          Live Billboard Preview
        </div>
        <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1">
          <Calendar className="w-3 h-3 text-blue-400" />
          {birthdayDate ? new Date(birthdayDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Birthday'}
        </span>
      </div>

      {/* Photo or Cake Display (NO STOCK PHOTOS!) */}
      {displayPhotos.length > 0 ? (
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-900 border border-slate-700 mb-4">
          <img
            src={displayPhotos[0]}
            alt={recipientName || 'Recipient'}
            className="w-full h-full object-cover"
          />
          {displayPhotos.length > 1 && (
            <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[10px] font-bold text-white">
              +{displayPhotos.length - 1} more
            </div>
          )}
        </div>
      ) : (
        <div className="py-2 flex flex-col items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-24 h-24 drop-shadow-[0_10px_20px_rgba(37,99,235,0.3)]">
            <rect x="70" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
            <ellipse cx="73" cy="52" rx="4" ry="7" fill="#facc15" />
            <rect x="97" y="50" width="6" height="36" rx="2" fill="#60a5fa" />
            <ellipse cx="100" cy="43" rx="4.5" ry="8" fill="#facc15" />
            <rect x="124" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
            <ellipse cx="127" cy="52" rx="4" ry="7" fill="#facc15" />
            <rect x="50" y="86" width="100" height="28" rx="6" fill="#bfdbfe" />
            <rect x="46" y="112" width="108" height="10" fill="#2563eb" />
            <rect x="44" y="122" width="112" height="36" rx="8" fill="#fed7aa" />
            <ellipse cx="100" cy="162" rx="68" ry="8" fill="#cbd5e1" opacity="0.9" />
          </svg>
          <span className="text-[10px] text-slate-400 font-medium">
            (No photo uploaded • Showing animated cake)
          </span>
        </div>
      )}

      {/* Subtitle / Heading */}
      <p className="text-xs font-bold text-blue-300 mb-0.5">
        Happy birthday to the {displayHeading}
      </p>

      {/* Recipient Name in glowing white/icy blue */}
      <h3 className="text-3xl font-black tracking-tight name-ice-glow line-clamp-1 mb-3">
        {recipientName.trim() || 'Jay Talpade'}
      </h3>

      {/* Quotation Message */}
      <div className="bg-[#091124]/90 backdrop-blur-md rounded-xl p-3.5 border border-blue-500/20 mb-4">
        <p className="text-xs text-slate-200 leading-relaxed italic line-clamp-3">
          "{message.trim() || 'Write your sweet birthday wish or funny inside joke here...'}"
        </p>
      </div>

      {/* Wished by tag */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0f172a] border border-blue-400/30 text-[10px] font-bold text-slate-200">
        <Sparkles className="w-3 h-3 text-sky-400" />
        <span>
          WISHED BY {isAnonymous ? 'A SECRET ADMIRER' : (senderName.trim().toUpperCase() || 'ARNAV')}
        </span>
      </div>
    </div>
  );
}
