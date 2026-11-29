'use client';

import React, { useState } from 'react';
import { Mail, Copy, Check, ExternalLink, ShieldCheck } from 'lucide-react';

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedIg, setCopiedIg] = useState(false);

  const handleCopy = (text: string, type: 'email' | 'ig') => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      if (type === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedIg(true);
        setTimeout(() => setCopiedIg(false), 2000);
      }
    }
  };

  return (
    <div className="relative text-white min-h-screen py-10 sm:py-16 w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="max-w-xl space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Contact Our Team
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Need help verifying your payment, modifying a dedication, or requesting content removal? Reach out to us directly through either channel below.
          </p>
        </div>

        {/* Contact Options Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Direct Email Card */}
          <div className="bg-[#0a051d]/85 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-2">
              <div className="text-xs font-bold text-[#c4b5ef] uppercase tracking-wider flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Direct Email</span>
              </div>
              <div className="text-sm sm:text-base font-semibold text-white break-all">
                happybirthdaymybeta@gmail.com
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('happybirthdaymybeta@gmail.com', 'email')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/30 hover:border-purple-400/50 rounded-xl text-xs font-bold text-slate-200 transition-all cursor-pointer min-h-[38px]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-purple-300" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href="mailto:happybirthdaymybeta@gmail.com"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-100 text-gray-950 rounded-xl text-xs font-black transition-all shadow-md min-h-[38px]"
              >
                <span>Send Email</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-950" />
              </a>
            </div>
          </div>

          {/* Instagram Card */}
          <div className="bg-[#0a051d]/85 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
            <div className="space-y-2">
              <div className="text-xs font-bold text-pink-400 uppercase tracking-wider flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-pink-400 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">
                @happybirthdaymybeta
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleCopy('happybirthdaymybeta', 'ig')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/30 hover:border-purple-400/50 rounded-xl text-xs font-bold text-slate-200 transition-all cursor-pointer min-h-[38px]"
              >
                {copiedIg ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-pink-300" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>

              <a
                href="https://instagram.com/happybirthdaymybeta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-slate-100 text-gray-950 rounded-xl text-xs font-black transition-all shadow-md min-h-[38px]"
              >
                <span>Open Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 text-gray-950" />
              </a>
            </div>
          </div>
        </div>

        {/* Helpful Info Box */}
        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-6 space-y-3 text-xs text-slate-300 shadow-xl leading-relaxed">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span>Support & Assistance Guidelines</span>
          </div>
          <ul className="space-y-2 list-disc pl-5 text-slate-300">
            <li>
              <strong>Payment Verification:</strong> If inquiring about an existing reservation or UPI transfer, please mention your <strong>Booking Code</strong> (e.g. <span className="text-purple-300 font-mono">BDAY-XXXX</span>).
            </li>
            <li>
              <strong>Content Moderation & Takedowns:</strong> If your name or image was posted without consent, reach out to us with the dedication link for prompt takedown.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
