'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, Mail } from 'lucide-react';

export default function SupportBanner() {
  const pathname = usePathname();

  // Do not display banner on contact page itself or admin views
  if (pathname === '/contact' || pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <section className="relative z-20 w-full max-w-full overflow-hidden border-t border-purple-900/30 bg-[#070318]/90 backdrop-blur-xl py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="space-y-1.5 max-w-xl">
          <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center justify-center md:justify-start gap-2">
            <span>Need Help or Have Questions?</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Reach out directly for booking assistance, payment verification, or takedown requests via Instagram{' '}
            <a
              href="https://instagram.com/happybirthdaymybeta"
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-400 hover:text-pink-300 font-semibold underline decoration-pink-500/40 transition-colors"
            >
              @happybirthdaymybeta
            </a>{' '}
            or Email{' '}
            <a
              href="mailto:happybirthdaymybeta@gmail.com"
              className="text-purple-300 hover:text-purple-200 font-semibold underline decoration-purple-500/40 transition-colors"
            >
              happybirthdaymybeta@gmail.com
            </a>.
          </p>
        </div>

        <div className="shrink-0 w-full sm:w-auto">
          <Link
            href="/contact"
            prefetch={true}
            className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-sm sm:text-base rounded-2xl shadow-[0_8px_30px_rgba(147,51,234,0.35)] border border-purple-400/40 transition-all transform hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap min-h-[52px]"
          >
            <Sparkles className="w-5 h-5 text-white shrink-0" />
            <span className="whitespace-nowrap tracking-wide">Contact Team Support</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
