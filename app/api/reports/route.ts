import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const { bookingId, reason, details } = await req.json();

    if (!bookingId || !reason) {
      return NextResponse.json({ error: 'Booking ID and reason are required' }, { status: 400 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      return NextResponse.json({ error: 'Dedication not found' }, { status: 404 });
    }

    const report = await prisma.report.create({
      data: {
        bookingId,
        reason: reason.trim(),
        details: details ? details.trim() : null,
      },
    });

    await prisma.booking.update({
      where: { id: bookingId },
      data: {
        isReported: true,
        reportCount: { increment: 1 },
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Thank you for reporting. Our moderation team will review this dedication shortly.',
      reportId: report.id,
    });
  } catch (error: any) {
    console.error('Report submission error:', error);
    return NextResponse.json({ error: 'Failed to submit report' }, { status: 500 });
  }
}
