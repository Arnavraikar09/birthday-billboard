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

      {/* Cake Display */}
      <div className="py-2 flex flex-col items-center justify-center">
        <img
          src="/cake-custom.png"
          alt="Birthday Cake"
          loading="eager"
          className="w-28 h-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
        />
      </div>

      {/* Subtitle / Heading */}
      <p className="text-xs font-bold text-blue-300 mb-0.5">
        Happy birthday to the {displayHeading}
      </p>

      {/* Recipient Name in glowing white/icy blue */}
      <h3 className="text-3xl font-black tracking-tight name-ice-glow line-clamp-1 mb-3">
        {recipientName.trim() || 'Rahul Patil'}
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
          WISHED BY {isAnonymous ? 'A SECRET ADMIRER' : (senderName.trim().toUpperCase() || 'VIJAY')}
        </span>
      </div>
    </div>
  );
}
