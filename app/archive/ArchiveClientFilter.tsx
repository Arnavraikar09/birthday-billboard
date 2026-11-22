'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search, Calendar, ChevronRight, Crown, Award } from 'lucide-react';

interface DedicationSummary {
  id: string;
  slug: string;
  recipientName: string;
  birthdayDate: string;
  headingTemplate: string;
  customHeading?: string | null;
  message: string;
  senderName?: string | null;
  isAnonymous: boolean;
  photos: string[];
  ranking?: number | null;
}

export default function ArchiveClientFilter({
  initialDedications,
}: {
  initialDedications: DedicationSummary[];
}) {
  const [search, setSearch] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const filtered = initialDedications.filter((d) => {
    const matchesSearch =
      !search.trim() ||
      d.recipientName.toLowerCase().includes(search.toLowerCase()) ||
      (d.senderName && d.senderName.toLowerCase().includes(search.toLowerCase())) ||
      (d.customHeading && d.customHeading.toLowerCase().includes(search.toLowerCase())) ||
      d.headingTemplate.toLowerCase().includes(search.toLowerCase()) ||
      d.message.toLowerCase().includes(search.toLowerCase());

    const matchesDate = !filterDate || d.birthdayDate === filterDate;

    return matchesSearch && matchesDate;
  });

  return (
    <div className="space-y-8">
      {/* Search and Date Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 bg-[#121522] border border-gray-800 rounded-2xl p-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by friend's name, sender, or joke..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
          />
        </div>

        {/* Date Filter */}
        <div className="flex items-center gap-2 bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-xs text-white">
          <Calendar className="w-4 h-4 text-purple-400" />
          <input
            type="date"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="bg-transparent focus:outline-none cursor-pointer"
          />
          {filterDate && (
            <button
              onClick={() => setFilterDate('')}
              className="text-[10px] text-gray-400 hover:text-white underline ml-1"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Grid of Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-[#10131f] border border-gray-800 rounded-3xl p-8 space-y-3">
          <p className="text-gray-400 text-sm">No birthday dedications found matching your search.</p>
          {(search || filterDate) && (
            <button
              onClick={() => {
                setSearch('');
                setFilterDate('');
              }}
              className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-xs font-semibold rounded-xl text-white"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-[#121522] border border-gray-800 hover:border-gray-700 rounded-2xl p-5 card-shadow flex flex-col justify-between group transition-all"
            >
              <div>
                {/* Photo Thumbnail */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-900 border border-gray-800 mb-4">
                  <img
                    src={
                      item.photos?.[0] ||
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
                    }
                    alt={item.recipientName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Rank tag */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-950/85 backdrop-blur-md text-[10px] font-black text-amber-300">
                    {item.ranking === 1 ? (
                      <>
                        <Crown className="w-3 h-3 text-amber-400 fill-amber-400" />
                        #1 Spotlight
                      </>
                    ) : (
                      <>Rank #{item.ranking || 2}</>
                    )}
                  </div>

                  {/* Date badge */}
                  <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/80 text-[10px] text-gray-300 font-semibold">
                    {new Date(item.birthdayDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </div>
                </div>

                {/* Recipient & Roast */}
                <div className="space-y-1 mb-2">
                  <h3 className="text-lg font-black text-white line-clamp-1">
                    {item.recipientName}
                  </h3>
                  <div className="text-xs font-bold text-rose-300 line-clamp-1">
                    {item.customHeading || item.headingTemplate}
                  </div>
                </div>

                <p className="text-xs text-gray-400 line-clamp-3 italic mb-4 leading-relaxed">
                  "{item.message}"
                </p>
              </div>

              <div className="pt-3 border-t border-gray-800/80 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 truncate max-w-[130px]">
                  By {item.isAnonymous ? 'Secret Admirer' : item.senderName || 'A Close Friend'}
                </span>
                <Link
                  href={`/d/${item.slug}`}
                  className="text-xs font-bold text-amber-400 hover:text-amber-300 flex items-center gap-0.5"
                >
                  View Dedication <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
