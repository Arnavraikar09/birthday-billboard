import React from 'react';
import Link from 'next/link';
import { Cake, ShieldCheck, Heart, Sparkles, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#02000c] border-t border-purple-900/30 text-slate-400 text-xs relative z-20 w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-700 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                <Cake className="w-4 h-4 text-white" />
              </div>
              <span className="text-base font-black tracking-tight text-white">
                Happy Birthday <span className="text-purple-300">Beta</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              The public screen dedicated to celebrating your best friends with affectionate banter and sweet memories.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/" prefetch={true} className="hover:text-purple-300 transition-colors">
                  Today's Billboard
                </Link>
              </li>
              <li>
                <Link href="/book" prefetch={true} className="hover:text-purple-300 transition-colors">
                  Book for Your Beta (₹75)
                </Link>
              </li>
              <li>
                <Link href="/faq" prefetch={true} className="hover:text-purple-300 transition-colors">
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
                <Link href="/content-guidelines" prefetch={true} className="hover:text-purple-300 transition-colors">
                  Content Moderation Guidelines
                </Link>
              </li>
              <li>
                <Link href="/terms" prefetch={true} className="hover:text-purple-300 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" prefetch={true} className="hover:text-purple-300 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" prefetch={true} className="hover:text-purple-300 transition-colors">
                  Refund & Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Team */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-4">
              Support & Inquiries
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Have questions about your booking, payment verification, or slot status?
            </p>
            <div className="space-y-2 text-xs mb-3">
              <a
                href="https://instagram.com/happybirthdaymybeta"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-pink-300 transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-pink-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@happybirthdaymybeta</span>
              </a>
              <a
                href="mailto:happybirthdaymybeta@gmail.com"
                className="flex items-center gap-2 text-slate-300 hover:text-purple-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                <span>happybirthdaymybeta@gmail.com</span>
              </a>
            </div>
            <div className="mt-4 pt-4 border-t border-purple-950/40">
              <Link
                href="/admin"
                prefetch={true}
                className="text-[11px] text-slate-500 hover:text-purple-300 transition-colors flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3 h-3 text-slate-400" />
                <span>Team Admin Login</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-purple-950/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Happy Birthday Beta. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Dedicated with love <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for best friends and betas everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
