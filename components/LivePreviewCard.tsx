'use client';

import React from 'react';
import { Crown, Sparkles, MessageCircle, Heart } from 'lucide-react';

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
  const displayPhotos = photos.length > 0 ? photos : ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'];

  return (
    <div className="w-full bg-[#131622] border-2 border-amber-500/40 rounded-3xl p-5 sm:p-6 card-shadow relative overflow-hidden text-white">
      {/* Background ambient glow */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Tag */}
      <div className="flex items-center justify-between mb-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-gradient-to-r from-amber-400 to-rose-400 text-gray-950 shadow-sm">
          <Crown className="w-3.5 h-3.5 fill-gray-950" />
          #1 Crown Spotlight Preview
        </div>
        <span className="text-[11px] font-semibold text-gray-400">
          {birthdayDate ? new Date(birthdayDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Birthday Date'}
        </span>
      </div>

      {/* Main Recipient Photo & Overlay */}
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 mb-4 group">
        <img
          src={displayPhotos[0]}
          alt={recipientName || 'Recipient'}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Small thumbnail stack if multiple photos */}
        {displayPhotos.length > 1 && (
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 text-[10px] font-bold text-white">
            <span>+{displayPhotos.length - 1} photos</span>
          </div>
        )}

        <div className="absolute top-2.5 left-2.5">
          <span className="px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-bold text-amber-300 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            Official Billboard
          </span>
        </div>
      </div>

      {/* Recipient Name & Roast Heading */}
      <div className="space-y-1.5 mb-3.5">
        <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white line-clamp-1">
          {recipientName.trim() || 'Your Friend’s Name'}
        </h3>
        <div className="inline-block px-2.5 py-1 rounded-lg bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-bold">
          {heading.trim() || 'Certified Legend & Professional Slacker'}
        </div>
      </div>

      {/* Roast Message */}
      <div className="bg-[#0b0c13] rounded-xl p-3.5 border border-gray-800/80 mb-4">
        <p className="text-xs text-gray-300 leading-relaxed italic line-clamp-4">
          "{message.trim() || 'Your hilarious roast and birthday message will appear here. Write something memorable, teasing, and fun!'}"
        </p>
      </div>

      {/* Sender Credit Footer */}
      <div className="flex items-center justify-between text-xs pt-2 border-t border-gray-800/80 text-gray-400">
        <div className="flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          <span>
            Dedicated by:{' '}
            <strong className="text-gray-200">
              {isAnonymous ? 'A Secret Admirer' : (senderName.trim() || 'You')}
            </strong>
          </span>
        </div>
        <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider">
          LIVE PREVIEW
        </div>
      </div>
    </div>
  );
}
