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
    <header className="sticky top-0 z-50 bg-[#010308]/90 backdrop-blur-md border-b border-blue-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform">
              <Cake className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                Happy Birthday <span className="text-blue-400">Beta</span>
              </span>
              <p className="text-[10px] text-slate-400 font-bold tracking-wider uppercase -mt-0.5">
                1 Date = 1 Exclusive Billboard
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-bold">
            <Link
              href="/"
              prefetch={true}
              className="text-slate-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              Today's Billboard
            </Link>
            <Link
              href="/#how-it-works"
              className="text-slate-300 hover:text-white transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/faq"
              prefetch={true}
              className="text-slate-300 hover:text-white transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/admin"
              prefetch={true}
              className="text-slate-400 hover:text-blue-300 text-xs flex items-center gap-1 py-1 px-2.5 rounded-full border border-slate-800 hover:border-slate-700 bg-slate-900/60 transition-all"
            >
              <Shield className="w-3 h-3 text-blue-400" />
              Admin
            </Link>
          </nav>

          {/* Solid Action CTA (No gradient) */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/book"
              prefetch={true}
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-black text-white transition-all bg-blue-600 hover:bg-blue-500 rounded-xl shadow-md shadow-blue-900/40"
            >
              <Calendar className="w-4 h-4 mr-1.5" />
              Book a Date (₹75)
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/book"
              className="px-3 py-1.5 text-xs font-black text-white bg-blue-600 rounded-lg shadow-sm"
            >
              Book
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-400 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#050814] px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 py-2 text-sm font-bold text-slate-200 hover:text-blue-400"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            Today's Billboard
          </Link>
          <Link
            href="/#how-it-works"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 py-2 text-sm font-bold text-slate-200 hover:text-blue-400"
          >
            <Cake className="w-4 h-4 text-blue-400" />
            How It Works
          </Link>
          <Link
            href="/faq"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 py-2 text-sm font-bold text-slate-200 hover:text-blue-400"
          >
            <Calendar className="w-4 h-4 text-blue-400" />
            FAQs
          </Link>
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 py-2 text-xs text-slate-400 hover:text-blue-400"
          >
            <Shield className="w-3.5 h-3.5 text-blue-400" />
            Admin Portal
          </Link>
          <div className="pt-2">
            <Link
              href="/book"
              onClick={() => setIsOpen(false)}
              className="w-full text-center block py-3 text-xs font-black text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow"
            >
              Book an Exclusive Billboard Date (₹75)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
