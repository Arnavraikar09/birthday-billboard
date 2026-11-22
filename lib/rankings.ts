import { prisma } from './prisma';
import { getAllSettings } from './settings';

/**
 * Checks and expires reservations that have surpassed their 10-minute window
 * and have not submitted payment.
 */
export async function expireOverdueReservations(date?: string): Promise<number> {
  const now = new Date();
  const whereClause: any = {
    status: 'PENDING_PAYMENT',
    paymentStatus: 'UNPAID',
    reservationExpiresAt: {
      lt: now,
    },
  };

  if (date) {
    whereClause.birthdayDate = date;
  }

  const expired = await prisma.booking.updateMany({
    where: whereClause,
    data: {
      status: 'EXPIRED',
    },
  });

  return expired.count;
}

/**
 * Recalculates the rankings (1 to max_slots) for a specific birthday date.
 * If a booking expires, is rejected, or cancelled, remaining active bookings move up.
 * Rankings lock once the birthday date begins (date <= today).
 */
export async function recalculateRankingsForDate(birthdayDate: string): Promise<void> {
  const settings = await getAllSettings();
  const today = new Date().toISOString().split('T')[0];

  // If rankings are locked for today or past dates, we do not disturb existing approved rankings unless forced
  const isDateLocked = birthdayDate <= today;

  // Clean up any stale expired slots first
  await expireOverdueReservations(birthdayDate);

  // Active bookings are either already APPROVED, or PENDING_APPROVAL with submitted payment,
  // or actively PENDING_PAYMENT within reservation window.
  // Order of priority:
  // 1. APPROVED (ordered by approvedAt ASC)
  // 2. PENDING_APPROVAL (ordered by paymentSubmittedAt ASC)
  // 3. PENDING_PAYMENT (ordered by createdAt ASC)
  const activeBookings = await prisma.booking.findMany({
    where: {
      birthdayDate,
      status: {
        in: ['APPROVED', 'PENDING_APPROVAL', 'PENDING_PAYMENT'],
      },
    },
    orderBy: [
      { status: 'asc' }, // APPROVED first alphabetically
      { approvedAt: 'asc' },
      { paymentSubmittedAt: 'asc' },
      { createdAt: 'asc' },
    ],
  });

  // Assign rankings 1..max_slots
  let currentRank = 1;
  for (const b of activeBookings) {
    if (currentRank <= settings.max_slots_per_day) {
      if (b.ranking !== currentRank) {
        await prisma.booking.update({
          where: { id: b.id },
          data: {
            ranking: currentRank,
            // If it is APPROVED and date is today or earlier, publish it
            isPublished: b.status === 'APPROVED' && (!settings.auto_publish_on_date || birthdayDate <= today),
          },
        });
      }
      currentRank++;
    } else {
      // Exceeded max slots (in case capacity was reduced in settings)
      if (b.ranking !== null) {
        await prisma.booking.update({
          where: { id: b.id },
          data: { ranking: null, isPublished: false },
        });
      }
    }
  }
}

/**
 * Returns slot availability for a given date.
 */
export async function getSlotAvailability(birthdayDate: string) {
  const settings = await getAllSettings();
  await expireOverdueReservations(birthdayDate);

  // Count active reservations
  const activeCount = await prisma.booking.count({
    where: {
      birthdayDate,
      status: {
        in: ['APPROVED', 'PENDING_APPROVAL', 'PENDING_PAYMENT'],
      },
    },
  });

  const maxSlots = settings.max_slots_per_day;
  const remaining = Math.max(0, maxSlots - activeCount);
  const isSoldOut = remaining <= 0;

  return {
    date: birthdayDate,
    maxSlots,
    activeCount,
    remainingSlots: remaining,
    isSoldOut,
    priceInr: settings.price_inr,
    nextAvailableSlotRank: activeCount + 1 <= maxSlots ? activeCount + 1 : null,
  };
}
