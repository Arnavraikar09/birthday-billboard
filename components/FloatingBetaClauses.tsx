'use client';

import React from 'react';
import { ShieldAlert, Sparkles, FileText, Scale } from 'lucide-react';

export default function FloatingBetaClauses() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-15 select-none">
      {/* Clause 1: Top Left above Cake */}
      <div className="absolute top-6 left-[3%] sm:left-[6%] animate-float-clause-1 hidden sm:block">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#02071a]/70 backdrop-blur-md border border-sky-400/30 text-sky-200 text-[11px] font-bold tracking-wide shadow-[0_0_20px_rgba(56,189,248,0.18)]">
          <Scale className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span>CLAUSE 1: Beta status is permanent & non-refundable</span>
        </div>
      </div>

      {/* Clause 2: Top Right above Name */}
      <div className="absolute top-8 right-[5%] sm:right-[10%] animate-float-clause-2 hidden md:block">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#02071a]/70 backdrop-blur-md border border-cyan-400/30 text-cyan-200 text-[11px] font-bold tracking-wide shadow-[0_0_20px_rgba(6,182,212,0.18)]">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span>CLAUSE 4(a): Birthday boy must fund the entire treat</span>
        </div>
      </div>

      {/* Clause 3: Mid Right near the wish message */}
      <div className="absolute top-1/2 right-[2%] sm:right-[5%] animate-float-clause-1 hidden lg:block">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#02071a]/70 backdrop-blur-md border border-blue-400/30 text-blue-200 text-[11px] font-bold tracking-wide shadow-[0_0_20px_rgba(59,130,246,0.18)]">
          <FileText className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span>CLAUSE 69: Aging verified. Wisdom still pending</span>
        </div>
      </div>

      {/* Clause 4: Lower Left beneath Cake */}
      <div className="absolute bottom-24 left-[4%] sm:left-[8%] animate-float-clause-2 hidden sm:block">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#02071a]/70 backdrop-blur-md border border-sky-400/30 text-sky-200 text-[11px] font-bold tracking-wide shadow-[0_0_20px_rgba(56,189,248,0.18)]">
          <ShieldAlert className="w-3.5 h-3.5 text-sky-400 shrink-0" />
          <span>CLAUSE 7: 100% legal immunity granted for all roasts</span>
        </div>
      </div>
    </div>
  );
}
