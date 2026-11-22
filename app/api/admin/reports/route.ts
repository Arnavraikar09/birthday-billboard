import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const reports = await prisma.report.findMany({
      include: {
        booking: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ reports });
  } catch (error: any) {
    console.error('Reports fetch error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { reportId, action } = await req.json(); // action: "DISMISS" | "UNPUBLISH_BOOKING"

    const report = await prisma.report.findUnique({
      where: { id: reportId },
    });

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    if (action === 'DISMISS') {
      await prisma.report.update({
        where: { id: reportId },
        data: { status: 'DISMISSED' },
      });
      return NextResponse.json({ success: true, message: 'Report dismissed' });
    } else if (action === 'UNPUBLISH_BOOKING') {
      await prisma.report.update({
        where: { id: reportId },
        data: { status: 'RESOLVED' },
      });

      await prisma.booking.update({
        where: { id: report.bookingId },
        data: {
          isPublished: false,
          status: 'REJECTED',
          rejectionReason: 'Takedown due to community report.',
        },
      });

      return NextResponse.json({ success: true, message: 'Booking unpublished and report resolved' });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    console.error('Report action error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
