import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSession } from '@/lib/auth';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await req.json();
    const { action, message, customHeading, recipientName } = body;

    const booking = await prisma.booking.findUnique({
      where: { id },
    });

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });
    }

    if (action === 'APPROVE') {
      const updated = await prisma.booking.update({
        where: { id },
        data: {
          approvalStatus: 'APPROVED',
          approvedAt: new Date(),
        },
      });
      return NextResponse.json({ success: true, booking: updated });
    } else if (action === 'EDIT') {
      const dataToUpdate: any = {};
      if (message !== undefined) dataToUpdate.message = message.trim();
      if (customHeading !== undefined) dataToUpdate.customHeading = customHeading ? customHeading.trim() : null;
      if (recipientName !== undefined) dataToUpdate.recipientName = recipientName.trim();

      const updated = await prisma.booking.update({
        where: { id },
        data: dataToUpdate,
      });
      return NextResponse.json({ success: true, booking: updated });
    } else {
      return NextResponse.json({ error: 'Invalid action. Must be APPROVE or EDIT.' }, { status: 400 });
    }
  } catch (error: any) {
    console.error('Approve content error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
