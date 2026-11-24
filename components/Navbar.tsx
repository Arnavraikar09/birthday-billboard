'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cake, Sparkles, Menu, X, Shield, Calendar } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // If on the homepage billboard, remove the header completely as requested
  if (pathname === '/') {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 bg-[#02000c]/90 backdrop-blur-md border-b border-purple-900/30 w-full max-w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-purple-700 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform shrink-0">
              <Cake className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div>
              <span className="text-sm sm:text-xl font-black tracking-tight text-white flex items-center gap-1 whitespace-nowrap">
                Happy Birthday <span className="text-purple-300">Beta</span>
              </span>
              <p className="text-[9px] sm:text-[10px] text-slate-400 font-bold tracking-wider uppercase -mt-0.5 whitespace-nowrap">
                1 Date = 1 Exclusive Billboard
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-bold">
            <Link
              href="/"
              prefetch={true}
              className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-300 shrink-0" />
              <span>Today's Billboard</span>
            </Link>
            <Link
              href="/faq"
              prefetch={true}
              className="text-slate-300 hover:text-white transition-colors whitespace-nowrap"
            >
              FAQ
            </Link>
            <Link
              href="/admin"
              prefetch={true}
              className="text-slate-400 hover:text-purple-200 text-xs flex items-center gap-1 py-1 px-2.5 rounded-full border border-purple-900/30 hover:border-purple-700/50 bg-purple-950/20 transition-all whitespace-nowrap"
            >
              <Shield className="w-3 h-3 text-purple-300 shrink-0" />
              <span>Admin</span>
            </Link>
          </nav>

          {/* High-Contrast Crisp White Button with Black Text */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/book"
              prefetch={true}
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-black text-gray-950 transition-all bg-white hover:bg-slate-100 rounded-xl shadow-[0_4px_20px_rgba(255,255,255,0.22)] border border-white whitespace-nowrap min-h-[42px]"
            >
              <Calendar className="w-4 h-4 mr-1.5 text-gray-950 shrink-0" />
              <span className="whitespace-nowrap">Book a Date (₹75)</span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/book"
              className="px-4 py-2 text-xs font-black text-gray-950 bg-white rounded-xl shadow-[0_2px_10px_rgba(255,255,255,0.2)] whitespace-nowrap min-h-[36px] flex items-center justify-center"
            >
              Book (₹75)
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white focus:outline-none min-h-[36px] min-w-[36px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 text-slate-300" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-purple-900/30 bg-[#070318]/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 py-2 text-sm font-bold text-slate-200 hover:text-purple-300"
          >
            <Sparkles className="w-4 h-4 text-purple-300" />
            Today's Billboard
          </Link>
          <Link
            href="/faq"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 py-2 text-sm font-bold text-slate-200 hover:text-purple-300"
          >
            <Calendar className="w-4 h-4 text-purple-300" />
            FAQs
          </Link>
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 py-2 text-xs text-slate-400 hover:text-purple-300"
          >
            <Shield className="w-3.5 h-3.5 text-purple-300" />
            Admin Portal
          </Link>
          <div className="pt-2">
            <Link
              href="/book"
              onClick={() => setIsOpen(false)}
              className="w-full text-center flex items-center justify-center py-3.5 px-4 text-xs sm:text-sm font-black text-gray-950 bg-white hover:bg-slate-100 rounded-xl shadow-lg border border-white whitespace-nowrap min-h-[48px]"
            >
              <span className="whitespace-nowrap">Book Billboard Date (₹75)</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
