import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { expireOverdueReservations } from '@/lib/rankings';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Auto expire any overdue reservations
    await expireOverdueReservations();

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
        { paymentUtr: { contains: q } },
        { senderName: { contains: q } },
      ];
    }

    const bookings = await prisma.booking.findMany({
      where,
      orderBy: [{ birthdayDate: 'desc' }, { ranking: 'asc' }, { createdAt: 'desc' }],
      include: {
        reports: true,
      },
    });

    const parsed = bookings.map((b) => {
      let photos: string[] = [];
      try {
        photos = JSON.parse(b.photos);
      } catch {}
      return { ...b, photos };
    });

    return NextResponse.json({ bookings: parsed });
  } catch (error: any) {
    console.error('Admin bookings fetch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
