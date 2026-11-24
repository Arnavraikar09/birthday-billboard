import React from 'react';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import BillboardHero from '@/components/BillboardHero';

export const revalidate = 10; // High-performance edge/server static revalidation (serves instant HTML in <5ms)

export default async function HomePage() {
  const settings = await getAllSettings();
  const today = new Date().toISOString().split('T')[0];

  // Fetch today's single exclusive approved dedication
  const todayDedicationRaw = await prisma.booking.findFirst({
    where: {
      birthdayDate: today,
      status: 'APPROVED',
    },
    orderBy: { ranking: 'asc' },
  });

  let todayDedication = null;
  if (todayDedicationRaw) {
    todayDedication = {
      id: todayDedicationRaw.id,
      slug: todayDedicationRaw.slug,
      recipientName: todayDedicationRaw.recipientName,
      birthdayDate: todayDedicationRaw.birthdayDate,
      headingTemplate: todayDedicationRaw.headingTemplate,
      customHeading: todayDedicationRaw.customHeading,
      message: todayDedicationRaw.message,
      senderName: todayDedicationRaw.senderName,
      isAnonymous: todayDedicationRaw.isAnonymous,
    };
  }

  return (
    <div className="relative text-white min-h-screen w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background: stays pinned on GPU with 0 scroll repaints */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      {/* 1. FRONT SCREEN: FULL 100VH BILLBOARD (NO HEADER, SEAMLESS NIGHTLIFE GRADIENT) */}
      <BillboardHero dedication={todayDedication} priceInr={75} />
    </div>
  );
}
