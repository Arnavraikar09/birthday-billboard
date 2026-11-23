'use client';

import React, { useState } from 'react';
import { Share2, Copy, Check, MessageCircle, X } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  recipientName: string;
  heading: string;
}

export default function ShareModal({
  isOpen,
  onClose,
  url,
  recipientName,
  heading,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fullUrl = typeof window !== 'undefined' ? `${window.location.origin}${url}` : url;
  const whatsappText = `Look what is on the Birthday Billboard today for ${recipientName}!\n"${heading}"\n\nCheck out the full dedicated billboard here: ${fullUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Birthday Billboard for ${recipientName}`,
        text: `Check out ${recipientName}'s Birthday Dedication on Happy Birthday Beta!`,
        url: fullUrl,
      });
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-gray-900 border border-gray-700 rounded-2xl p-6 shadow-2xl text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold">Share This Dedication</h3>
            <p className="text-xs text-gray-400">Make {recipientName}'s birthday viral!</p>
          </div>
        </div>

        {/* WhatsApp Share Button */}
        <div className="space-y-3 my-5">
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 py-3 px-4 bg-emerald-600 hover:bg-emerald-500 font-bold rounded-xl text-white transition-all shadow-md shadow-emerald-900/30"
          >
            <MessageCircle className="w-5 h-5" />
            Share on WhatsApp
          </a>

          {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
            <button
              onClick={handleNativeShare}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gray-800 hover:bg-gray-700 font-semibold rounded-xl text-white transition-all"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              More Share Options
            </button>
          )}
        </div>

        {/* Copy Link Field */}
        <div>
          <label className="text-xs text-gray-400 mb-1.5 block">Unique Shareable Link</label>
          <div className="flex items-center gap-2 bg-gray-950 border border-gray-700 rounded-xl p-1.5 pl-3">
            <input
              type="text"
              readOnly
              value={fullUrl}
              className="bg-transparent text-xs text-gray-300 w-full focus:outline-none select-all"
            />
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-gray-900 text-xs font-bold rounded-lg flex items-center gap-1 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-gray-900" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
