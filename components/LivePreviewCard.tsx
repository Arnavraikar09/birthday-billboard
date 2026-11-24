'use client';

import React from 'react';
import { Sparkles, Calendar } from 'lucide-react';

interface LivePreviewCardProps {
  recipientName: string;
  heading: string;
  message: string;
  senderName: string;
  isAnonymous: boolean;
  birthdayDate: string;
}

export default function LivePreviewCard({
  recipientName,
  heading,
  message,
  senderName,
  isAnonymous,
  birthdayDate,
}: LivePreviewCardProps) {
  const displayHeading =
    heading || 'birthday of my beta';

  return (
    <div className="w-full billboard-stage-bg border border-purple-500/30 rounded-3xl p-5 sm:p-6 relative overflow-hidden text-white shadow-2xl">
      {/* Background ambient glow matching billboard stage */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-52 h-52 rounded-full stage-glow-spot blur-2xl pointer-events-none -z-10" />
      <div className="absolute inset-0 stage-vignette pointer-events-none -z-10" />

      {/* Floating mini balloons */}
      <div className="absolute top-4 right-5 pointer-events-none opacity-80 animate-balloon-bob">
        <svg width="26" height="42" viewBox="0 0 58 96" fill="none">
          <ellipse cx="29" cy="32" rx="27" ry="32" fill="#22c55e" />
          <ellipse cx="21" cy="20" rx="9" ry="12" fill="#86efac" opacity="0.6" />
          <polygon points="26,62 32,62 29,67" fill="#16a34a" />
          <path d="M29 67 Q22 80, 29 95" stroke="#86efac" strokeWidth="1.5" fill="none" opacity="0.7" />
        </svg>
      </div>

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/30">
          <Sparkles className="w-3 h-3 text-[#c4b5ef]" />
          Live Billboard Preview
        </div>
        <span className="text-[11px] font-bold text-slate-300 flex items-center gap-1">
          <Calendar className="w-3 h-3 text-[#c4b5ef]" />
          {birthdayDate ? new Date(birthdayDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Birthday'}
        </span>
      </div>

      {/* Cake Display (Stable, no movement) */}
      <div className="py-2 flex flex-col items-center justify-center relative z-10">
        <img
          src="/cake-custom.png"
          alt="Birthday Cake"
          loading="eager"
          className="w-28 h-auto object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)]"
        />
      </div>

      {/* Subtitle / Heading */}
      <p className="font-cabinet text-xs font-extrabold uppercase tracking-tight headline-lodu-gradient mb-0.5 relative z-10">
        Happy birthday to {displayHeading}
      </p>

      {/* Recipient Name in luminous lilac/violet billboard gradient */}
      <h3 className="font-cabinet text-3xl font-black tracking-tight name-lodu-gradient uppercase line-clamp-1 mb-3 relative z-10">
        {recipientName.trim() || 'Rahul Patil'}
      </h3>

      {/* Quotation Message in billboard translucent frosted glass */}
      <div className="bg-[#05030f]/60 backdrop-blur-md rounded-2xl p-4 border border-white/10 mb-4 relative z-10">
        <p className="font-helvetica text-xs text-white/85 leading-relaxed italic line-clamp-3">
          "{message.trim() || 'Write your sweet birthday wish or funny inside joke here...'}"
        </p>
      </div>

      {/* Wished by tag */}
      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.08] backdrop-blur-md px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/80 relative z-10">
        <Sparkles className="w-3 h-3 text-[#c4b5ef]" />
        <span>
          WISHED BY {isAnonymous ? 'A SECRET ADMIRER' : (senderName.trim().toUpperCase() || 'VIJAY')}
        </span>
      </div>
    </div>
  );
}
