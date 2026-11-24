import { prisma } from './prisma';
import { getAllSettings } from './settings';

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

  // Fast read check first to avoid unnecessary SQLite write locks when nothing is overdue
  const count = await prisma.booking.count({ where: whereClause });
  if (count === 0) {
    return 0;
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
 * Single day dedication takeover.
 * Assigns rank 1 to the single verified/active booking of that date.
 */
export async function recalculateRankingsForDate(birthdayDate: string): Promise<void> {
  const settings = await getAllSettings();
  const today = new Date().toISOString().split('T')[0];

  await expireOverdueReservations(birthdayDate);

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

  // Only the single #1 booking gets published for the day
  let isFirst = true;
  for (const b of activeBookings) {
    if (isFirst) {
      await prisma.booking.update({
        where: { id: b.id },
        data: {
          ranking: 1,
          isPublished: b.status === 'APPROVED' && (!settings.auto_publish_on_date || birthdayDate <= today),
        },
      });
      isFirst = false;
    } else {
      // Any overflow is unranked
      await prisma.booking.update({
        where: { id: b.id },
        data: { ranking: null, isPublished: false },
      });
    }
  }
}

/**
 * Slot availability: strictly 1 slot per date.
 */
export async function getSlotAvailability(birthdayDate: string) {
  const settings = await getAllSettings();
  await expireOverdueReservations(birthdayDate);

  const activeCount = await prisma.booking.count({
    where: {
      birthdayDate,
      status: {
        in: ['APPROVED', 'PENDING_APPROVAL', 'PENDING_PAYMENT'],
      },
    },
  });

  const maxSlots = 1;
  const remaining = activeCount >= 1 ? 0 : 1;
  const isSoldOut = remaining <= 0;

  return {
    date: birthdayDate,
    maxSlots: 1,
    activeCount,
    remainingSlots: remaining,
    isSoldOut,
    priceInr: 75,
    nextAvailableSlotRank: remaining > 0 ? 1 : null,
  };
}
