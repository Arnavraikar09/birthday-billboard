import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';
import { recalculateRankingsForDate } from '@/lib/rankings';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const { action, notes } = await req.json(); // action: "APPROVE" | "REJECT"

    const booking = await prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    if (action === 'APPROVE') {
      const isPaid = booking.paymentStatus === 'VERIFIED';
      const updated = await prisma.booking.update({
        where: { id },
        data: {
          approvalStatus: 'APPROVED',
          approvedAt: new Date(),
          status: isPaid ? 'APPROVED' : 'PENDING_APPROVAL',
          isPublished: isPaid,
        },
      });

      await recalculateRankingsForDate(booking.birthdayDate);
      return NextResponse.json({ success: true, booking: updated });
    } else if (action === 'REJECT') {
      const updated = await prisma.booking.update({
        where: { id },
        data: {
          approvalStatus: 'REJECTED',
          status: 'REJECTED',
          rejectionReason: notes || 'Content does not meet community guidelines.',
          ranking: null,
          isPublished: false,
        },
      });

      // Free up slot and bump other reservations up!
      await recalculateRankingsForDate(booking.birthdayDate);
      return NextResponse.json({ success: true, booking: updated });
    } else {
      return NextResponse.json({ error: 'Invalid action. Must be APPROVE or REJECT' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Approve content error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
