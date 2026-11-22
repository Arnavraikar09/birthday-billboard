'use client';

import React from 'react';
import { Sparkles, Heart } from 'lucide-react';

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
    heading && heading.toLowerCase().includes('beta')
      ? heading
      : 'Today is the birthday of my beta';

  return (
    <div className="w-full billboard-bg border-2 border-pink-500/30 rounded-3xl p-5 sm:p-6 card-shadow relative overflow-hidden text-white">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Floating mini balloons */}
      <div className="absolute top-4 right-6 pointer-events-none opacity-80">
        <svg width="28" height="46" viewBox="0 0 58 96" fill="none">
          <ellipse cx="29" cy="32" rx="27" ry="32" fill="#22c55e" />
          <ellipse cx="21" cy="20" rx="9" ry="12" fill="#86efac" opacity="0.6" />
          <polygon points="26,62 32,62 29,67" fill="#16a34a" />
          <path d="M29 67 Q22 80, 29 95" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-pink-500/20 text-pink-300 border border-pink-500/30">
          <Sparkles className="w-3 h-3 text-pink-400" />
          Billboard Preview
        </div>
        <span className="text-[11px] font-bold text-gray-400">
          {birthdayDate ? new Date(birthdayDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Birthday'}
        </span>
      </div>

      {/* Photo or Cake Display */}
      {displayPhotos.length > 0 ? (
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-900 border border-white/20 mb-4">
          <img
            src={displayPhotos[0]}
            alt={recipientName || 'Recipient'}
            className="w-full h-full object-cover"
          />
          {displayPhotos.length > 1 && (
            <div className="absolute bottom-2 right-2 bg-black/75 px-2 py-0.5 rounded text-[10px] font-bold">
              +{displayPhotos.length - 1} more
            </div>
          )}
        </div>
      ) : (
        <div className="py-2 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-28 h-28 drop-shadow-[0_10px_20px_rgba(244,114,182,0.3)]">
            <rect x="70" y="58" width="6" height="28" rx="2" fill="#38bdf8" />
            <ellipse cx="73" cy="52" rx="4" ry="7" fill="#facc15" />
            <rect x="97" y="50" width="6" height="36" rx="2" fill="#ec4899" />
            <ellipse cx="100" cy="43" rx="4.5" ry="8" fill="#facc15" />
            <rect x="124" y="58" width="6" height="28" rx="2" fill="#a855f7" />
            <ellipse cx="127" cy="52" rx="4" ry="7" fill="#facc15" />
            <rect x="50" y="86" width="100" height="28" rx="6" fill="#fbcfe8" />
            <rect x="46" y="112" width="108" height="10" fill="#f43f5e" />
            <rect x="44" y="122" width="112" height="36" rx="8" fill="#fed7aa" />
            <ellipse cx="100" cy="162" rx="68" ry="8" fill="#e2e8f0" opacity="0.9" />
          </svg>
        </div>
      )}

      {/* Subtitle / Heading */}
      <p className="text-xs font-bold text-gray-300 mb-1">
        {displayHeading}
      </p>

      {/* Recipient Name in glowing gradient */}
      <h3 className="text-2xl sm:text-3xl font-black tracking-tight name-gradient line-clamp-1 mb-3">
        {recipientName.trim() || 'Your Beta’s Name'}
      </h3>

      {/* Quotation Message */}
      <div className="bg-black/40 backdrop-blur-md rounded-xl p-3.5 border border-white/10 mb-4">
        <p className="text-xs text-gray-200 leading-relaxed italic line-clamp-3">
          "{message.trim() || 'Write your sweet birthday wish, funny teasing, or inside joke here...'}"
        </p>
      </div>

      {/* Wished by tag */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold text-gray-300">
        <span>🪄</span>
        <span>
          WISHED BY {isAnonymous ? 'A SECRET ADMIRER' : (senderName.trim().toUpperCase() || 'YOU')}
        </span>
      </div>
    </div>
  );
}
