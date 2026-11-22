import React from 'react';
import Link from 'next/link';
import { Flame, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#090b11] border-t border-gray-800 text-gray-400 text-sm mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center text-white">
                <Flame className="w-5 h-5 text-amber-100" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">
                ROAST <span className="text-amber-400">&</span> TOAST
              </span>
            </Link>
            <p className="text-xs text-gray-400 leading-relaxed">
              The public digital birthday billboard that turns boring greeting cards into viral, hilarious, and unforgettable birthday dedications.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Direct Bank-to-Bank UPI Payment</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/#billboard" className="hover:text-amber-400 transition-colors">
                  Today's Billboard
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-amber-400 transition-colors">
                  Book a Dedication
                </Link>
              </li>
              <li>
                <Link href="/archive" className="hover:text-amber-400 transition-colors">
                  Wall of Fame (Archive)
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-amber-400 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-amber-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Guidelines */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-4">
              Trust & Safety
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/content-guidelines" className="hover:text-amber-400 transition-colors">
                  Content Moderation Guidelines
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-amber-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-amber-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-amber-400 transition-colors">
                  Refund & Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Team */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-4">
              Get In Touch
            </h4>
            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              Have questions about your booking, payment verification, or slot status?
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Contact Team Support
            </Link>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <Link
                href="/admin"
                className="text-[11px] text-gray-400 hover:text-gray-300 transition-colors block"
              >
                🔐 Team Admin Login
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Roast & Toast Billboard. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with playful banter <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for best friends everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
