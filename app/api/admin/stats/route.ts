import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const today = new Date().toISOString().split('T')[0];

    // Total bookings count
    const totalBookings = await prisma.booking.count();

    // Pending payment review
    const pendingPaymentReview = await prisma.booking.count({
      where: {
        paymentStatus: 'SUBMITTED',
        status: 'PENDING_APPROVAL',
      },
    });

    // Pending content approval
    const pendingContentApproval = await prisma.booking.count({
      where: {
        approvalStatus: 'PENDING',
        status: { in: ['PENDING_APPROVAL', 'PENDING_PAYMENT'] },
      },
    });

    // Approved & live
    const approvedCount = await prisma.booking.count({
      where: { status: 'APPROVED' },
    });

    // Verified revenue
    const paidBookings = await prisma.booking.findMany({
      where: { paymentStatus: 'VERIFIED' },
      select: { amount: true },
    });
    const totalRevenue = paidBookings.reduce((sum, b) => sum + b.amount, 0);

    // Today's billboard slots
    const todaySlots = await prisma.booking.findMany({
      where: {
        birthdayDate: today,
        status: { in: ['APPROVED', 'PENDING_APPROVAL', 'PENDING_PAYMENT'] },
      },
      orderBy: { ranking: 'asc' },
    });

    // Pending reports
    const pendingReportsCount = await prisma.report.count({
      where: { status: 'PENDING' },
    });

    return NextResponse.json({
      totalBookings,
      totalRevenue,
      pendingPaymentReview,
      pendingContentApproval,
      approvedCount,
      todaySlotsCount: todaySlots.length,
      todaySlots,
      pendingReportsCount,
    });
  } catch (error: any) {
    console.error('Stats error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
