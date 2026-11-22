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
    const { action, notes } = await req.json(); // action: "VERIFY" | "REJECT"

    const booking = await prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    if (action === 'VERIFY') {
      // Check if content approval is also already approved
      const isApproved = booking.approvalStatus === 'APPROVED';

      const updated = await prisma.booking.update({
        where: { id },
        data: {
          paymentStatus: 'VERIFIED',
          paymentVerifiedAt: new Date(),
          status: isApproved ? 'APPROVED' : 'PENDING_APPROVAL',
        },
      });

      await recalculateRankingsForDate(booking.birthdayDate);
      return NextResponse.json({ success: true, booking: updated });
    } else if (action === 'REJECT') {
      const updated = await prisma.booking.update({
        where: { id },
        data: {
          paymentStatus: 'REJECTED',
          status: 'REJECTED',
          rejectionReason: notes || 'Payment verification failed (UTR invalid or not credited).',
        },
      });

      // Free up slot and bump other reservations up!
      await recalculateRankingsForDate(booking.birthdayDate);
      return NextResponse.json({ success: true, booking: updated });
    } else {
      return NextResponse.json({ error: 'Invalid action. Must be VERIFY or REJECT' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Verify payment error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
