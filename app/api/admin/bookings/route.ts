import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { cleanupExpiredReservations } from '@/lib/booking-service';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Auto-expire any overdue 10-minute holds
    await cleanupExpiredReservations();

    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date');
    const status = searchParams.get('status');
    const search = searchParams.get('search');

    const where: any = {};

    if (date) {
      where.birthdayDate = date;
    }

    if (status && status !== 'ALL') {
      where.status = status;
    }

    if (search && search.trim()) {
      const q = search.trim();
      where.OR = [
        { recipientName: { contains: q } },
        { bookingCode: { contains: q } },
        { customerEmail: { contains: q } },
        { senderName: { contains: q } },
        { message: { contains: q } },
      ];
    }

    const bookings = await prisma.booking.findMany({
      where,
      orderBy: [{ birthdayDate: 'desc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json({ bookings });
  } catch (error: any) {
    console.error('Admin bookings fetch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
