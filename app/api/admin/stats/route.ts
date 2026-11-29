import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { getTodayIST } from '@/lib/date-utils';
import { cleanupExpiredReservations } from '@/lib/booking-service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Clean up overdue 10-minute holds
    await cleanupExpiredReservations();

    const todayIST = getTodayIST();

    const [
      totalBookings,
      pendingPaymentCount,
      pendingVerificationCount,
      confirmedCount,
      publishedCount,
      cancelledCount,
      expiredCount,
      verifiedBookings,
      todayDedication,
    ] = await Promise.all([
      prisma.booking.count(),
      prisma.booking.count({ where: { status: 'PENDING_PAYMENT' } }),
      prisma.booking.count({ where: { status: 'PENDING_VERIFICATION' } }),
      prisma.booking.count({ where: { status: 'CONFIRMED' } }),
      prisma.booking.count({ where: { status: 'PUBLISHED' } }),
      prisma.booking.count({ where: { status: 'CANCELLED' } }),
      prisma.booking.count({ where: { status: 'EXPIRED' } }),
      prisma.booking.findMany({
        where: { paymentStatus: 'VERIFIED' },
        select: { amount: true },
      }),
      prisma.booking.findFirst({
        where: {
          birthdayDate: todayIST,
          status: { in: ['CONFIRMED', 'PUBLISHED'] },
        },
      }),
    ]);

    const totalRevenue = verifiedBookings.reduce((acc, b) => acc + (b.amount || 75), 0);

    return NextResponse.json({
      stats: {
        totalBookings,
        pendingPaymentCount,
        pendingVerificationCount,
        confirmedCount,
        publishedCount,
        cancelledOrExpiredCount: cancelledCount + expiredCount,
        cancelledCount,
        expiredCount,
        totalRevenue,
      },
      todayDedication,
    });
  } catch (error: any) {
    console.error('Stats error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
