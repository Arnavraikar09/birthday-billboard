'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Cake, Sparkles, Menu, X, Shield, Calendar, Award, Heart } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#080612]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-amber-400 flex items-center justify-center text-white shadow-lg shadow-purple-500/25 group-hover:scale-105 transition-transform">
              <Cake className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                Happy Birthday <span className="name-gradient">Beta</span>
              </span>
              <p className="text-[10px] text-gray-400 font-bold tracking-wider uppercase -mt-0.5">
                The Public Birthday Billboard
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-bold">
            <Link
              href="/"
              className="text-gray-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-pink-400" />
              Today's Billboard
            </Link>
            <Link
              href="/archive"
              className="text-gray-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Award className="w-3.5 h-3.5 text-purple-400" />
              Wall of Fame
            </Link>
            <Link
              href="/#how-it-works"
              className="text-gray-300 hover:text-white transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/faq"
              className="text-gray-300 hover:text-white transition-colors"
            >
              FAQ
            </Link>
            <Link
              href="/admin"
              className="text-gray-400 hover:text-pink-300 text-xs flex items-center gap-1 py-1 px-2.5 rounded-full border border-gray-800 hover:border-gray-700 bg-gray-900/60 transition-all"
            >
              <Shield className="w-3 h-3 text-pink-400" />
              Admin
            </Link>
          </nav>

          {/* Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/book"
              className="relative inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-black text-gray-950 transition-all duration-200 bg-gradient-to-r from-amber-400 via-pink-400 to-purple-400 rounded-xl hover:scale-105 active:scale-95 shadow-md shadow-pink-500/20"
            >
              <Calendar className="w-4 h-4 mr-1.5" />
              Book for Your Beta
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/book"
              className="px-3 py-1.5 text-xs font-black text-gray-950 bg-gradient-to-r from-amber-400 to-pink-400 rounded-lg shadow-sm"
            >
              Book
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-400 hover:text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-800 bg-[#080612] px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-sm font-bold text-gray-200 hover:text-pink-400"
          >
            🎂 Today's Billboard
          </Link>
          <Link
            href="/archive"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-sm font-bold text-gray-200 hover:text-purple-400"
          >
            🏆 Wall of Fame (Archive)
          </Link>
          <Link
            href="/#how-it-works"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-sm font-bold text-gray-200 hover:text-pink-400"
          >
            💡 How It Works
          </Link>
          <Link
            href="/faq"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-sm font-bold text-gray-200 hover:text-pink-400"
          >
            ❓ FAQs
          </Link>
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-xs text-gray-400 hover:text-pink-400"
          >
            🛡️ Admin Portal
          </Link>
          <div className="pt-2">
            <Link
              href="/book"
              onClick={() => setIsOpen(false)}
              className="w-full text-center block py-3 text-xs font-black text-gray-950 bg-gradient-to-r from-amber-400 via-pink-400 to-purple-400 rounded-xl shadow"
            >
              Book a Billboard Screen (From ₹99)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
