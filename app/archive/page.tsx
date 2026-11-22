import React from 'react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import { Award, Search, Calendar, ChevronRight, Lock } from 'lucide-react';
import ArchiveClientFilter from './ArchiveClientFilter';

export const revalidate = 0;

export default async function ArchivePage() {
  const settings = await getAllSettings();

  if (!settings.archive_enabled) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-gray-900 border border-gray-800 rounded-3xl text-center space-y-4">
        <Lock className="w-12 h-12 text-amber-400 mx-auto" />
        <h2 className="text-xl font-bold text-white">Archive Temporarily Disabled</h2>
        <p className="text-xs text-gray-400">
          The public archive has been paused by the site administrators.
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 bg-amber-500 text-gray-950 font-bold rounded-xl text-xs"
        >
          Return Home
        </Link>
      </div>
    );
  }

  // Fetch approved dedications
  const records = await prisma.booking.findMany({
    where: {
      status: 'APPROVED',
    },
    orderBy: [{ birthdayDate: 'desc' }, { ranking: 'asc' }],
  });

  const parsed = records.map((b) => {
    let photos: string[] = [];
    try {
      photos = JSON.parse(b.photos);
    } catch {}
    return {
      id: b.id,
      slug: b.slug,
      recipientName: b.recipientName,
      birthdayDate: b.birthdayDate,
      headingTemplate: b.headingTemplate,
      customHeading: b.customHeading,
      message: b.message,
      senderName: b.senderName,
      isAnonymous: b.isAnonymous,
      photos,
      ranking: b.ranking,
    };
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10">
      {/* Header */}
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-2">
          <Award className="w-3.5 h-3.5" />
          Wall of Fame Archive
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          The Public Roast & Toast Wall
        </h1>
        <p className="text-sm text-gray-400 mt-2 leading-relaxed">
          Explore past celebrations, legendary roasts, and sweet tributes that have lit up the Birthday Billboard.
        </p>
      </div>

      {/* Client Search and Filter Grid */}
      <ArchiveClientFilter initialDedications={parsed} />
    </div>
  );
}
