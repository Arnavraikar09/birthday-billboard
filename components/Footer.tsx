import React from 'react';
import Link from 'next/link';
import { Cake, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#02040b] border-t border-purple-900/30 text-slate-400 text-xs relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white">
                <Cake className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-black tracking-tight text-white">
                Happy Birthday <span className="text-blue-400">Beta</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              1 Date = 1 Exclusive Billboard. The public screen dedicated to celebrating your best friends with affectionate banter and sweet memories.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Direct Bank-to-Bank UPI (0% Fees)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/" prefetch={true} className="hover:text-blue-400 transition-colors">
                  Today's Billboard
                </Link>
              </li>
              <li>
                <Link href="/book" prefetch={true} className="hover:text-blue-400 transition-colors">
                  Book for Your Beta (₹75)
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-blue-400 transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/faq" prefetch={true} className="hover:text-blue-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Guidelines */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-4">
              Trust & Safety
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/content-guidelines" prefetch={true} className="hover:text-blue-400 transition-colors">
                  Content Moderation Guidelines
                </Link>
              </li>
              <li>
                <Link href="/terms" prefetch={true} className="hover:text-blue-400 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" prefetch={true} className="hover:text-blue-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" prefetch={true} className="hover:text-blue-400 transition-colors">
                  Refund & Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Team */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-4">
              Support & Admin
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Have questions about your booking, payment verification, or slot status?
            </p>
            <Link
              href="/contact"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Contact Team Support
            </Link>
            <div className="mt-4 pt-4 border-t border-slate-900">
              <Link
                href="/admin"
                prefetch={true}
                className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3 h-3 text-slate-400" />
                <span>Team Admin Login</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Happy Birthday Beta. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Dedicated with love <Heart className="w-3 h-3 text-blue-500 fill-blue-500" /> for best friends and betas everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
