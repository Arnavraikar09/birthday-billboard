import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import { buildUPIIntentURI, generateUPIQRCodeDataUrl } from '@/lib/upi';
import { submitCustomerPayment } from '@/lib/booking-service';

export const dynamic = 'force-dynamic';

/**
 * GET /api/bookings/[id]
 * Retrieves booking information and payment instructions.
 * If 10-minute timer expired in PENDING_PAYMENT, automatically updates status to EXPIRED.
 */
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    let booking = await prisma.booking.findFirst({
      where: {
        OR: [{ bookingCode: id }, { id: id }],
      },
    });

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found.' }, { status: 404 });
    }

    const now = new Date();

    // If still in PENDING_PAYMENT and expired, update to EXPIRED
    if (booking.status === 'PENDING_PAYMENT' && booking.reservationExpiresAt <= now) {
      booking = await prisma.booking.update({
        where: { id: booking.id },
        data: { status: 'EXPIRED' },
      });
    }

    const settings = await getAllSettings();

    // Build UPI details
    const vpa = settings.upi_vpa || 'birthdaybillboard@upi';
    const payeeName = settings.upi_payee_name || 'Birthday Billboard';
    const amount = booking.amount || 75;

    const upiPayload = {
      vpa,
      payeeName,
      amount,
      transactionNote: `Billboard ${booking.bookingCode}`,
    };

    const upiIntentUri = buildUPIIntentURI(upiPayload);
    const upiQrCodeUrl = settings.upi_qr_image
      ? settings.upi_qr_image
      : await generateUPIQRCodeDataUrl(upiPayload);

    // Calculate remaining seconds if still in reservation window
    let remainingSeconds = 0;
    if (booking.status === 'PENDING_PAYMENT') {
      remainingSeconds = Math.max(0, Math.floor((booking.reservationExpiresAt.getTime() - now.getTime()) / 1000));
    }

    return NextResponse.json({
      booking: {
        id: booking.id,
        bookingCode: booking.bookingCode,
        recipientName: booking.recipientName,
        birthdayDate: booking.birthdayDate,
        headingTemplate: booking.headingTemplate,
        customHeading: booking.customHeading,
        message: booking.message,
        senderName: booking.senderName,
        isAnonymous: booking.isAnonymous,
        customerEmail: booking.customerEmail,
        amount: booking.amount,
        status: booking.status,
        paymentStatus: booking.paymentStatus,
        reservationExpiresAt: booking.reservationExpiresAt.toISOString(),
        paymentSubmittedAt: booking.paymentSubmittedAt?.toISOString() || null,
        paymentVerifiedAt: booking.paymentVerifiedAt?.toISOString() || null,
        createdAt: booking.createdAt.toISOString(),
      },
      paymentInfo: {
        upiVpa: vpa,
        payeeName,
        amount,
        upiIntentUri,
        upiQrCodeUrl,
        remainingSeconds,
        isExpired: booking.status === 'EXPIRED',
      },
    });
  } catch (error: any) {
    console.error('Error fetching booking:', error);
    return NextResponse.json({ error: 'Failed to fetch booking details.' }, { status: 500 });
  }
}

/**
 * POST /api/bookings/[id] or PATCH /api/bookings/[id]
 * Triggered when the customer clicks "I've Paid".
 * Transitions PENDING_PAYMENT -> PENDING_VERIFICATION.
 * Once verified, this date remains reserved indefinitely until manual admin review.
 */
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const updated = await submitCustomerPayment(id);

    return NextResponse.json({
      success: true,
      message: 'Payment submitted! Your booking is now pending manual verification.',
      booking: updated,
    });
  } catch (error: any) {
    console.error('Submit payment error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to submit payment.' },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  return POST(req, { params });
}
