import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import { recalculateRankingsForDate } from '@/lib/rankings';
import { buildUPIIntentURI, generateUPIQRCodeDataUrl } from '@/lib/upi';

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Find by bookingCode or id
    let booking = await prisma.booking.findFirst({
      where: {
        OR: [{ bookingCode: id }, { id: id }],
      },
    });

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    const now = new Date();

    // Check if reservation expired
    if (booking.status === 'PENDING_PAYMENT' && booking.reservationExpiresAt < now) {
      booking = await prisma.booking.update({
        where: { id: booking.id },
        data: { status: 'EXPIRED' },
      });
      // Recalculate rankings to promote lower slots
      await recalculateRankingsForDate(booking.birthdayDate);
    }

    const settings = await getAllSettings();

    // Build UPI QR code and intent URI
    let upiIntentUri = '';
    let upiQrCodeUrl = '';

    if (booking.status === 'PENDING_PAYMENT') {
      const upiPayload = {
        vpa: settings.upi_vpa,
        payeeName: settings.upi_payee_name,
        amount: booking.amount,
        transactionNote: `Slot ${booking.bookingCode}`,
      };

      upiIntentUri = buildUPIIntentURI(upiPayload);
      upiQrCodeUrl = settings.upi_qr_image
        ? settings.upi_qr_image
        : await generateUPIQRCodeDataUrl(upiPayload);
    }

    let parsedPhotos: string[] = [];
    try {
      parsedPhotos = JSON.parse(booking.photos);
    } catch {
      parsedPhotos = [];
    }

    return NextResponse.json({
      booking: {
        ...booking,
        photos: parsedPhotos,
      },
      paymentInfo: {
        upiVpa: settings.upi_vpa,
        payeeName: settings.upi_payee_name,
        amount: booking.amount,
        upiIntentUri,
        upiQrCodeUrl,
        instructions: settings.upi_instructions,
        isExpired: booking.status === 'EXPIRED',
      },
    });
  } catch (error: any) {
    console.error('Error fetching booking:', error);
    return NextResponse.json({ error: 'Failed to fetch booking' }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await req.json();
    const { utr, screenshotUrl } = body;

    const booking = await prisma.booking.findFirst({
      where: {
        OR: [{ bookingCode: id }, { id: id }],
      },
    });

    if (!booking) {
      return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    if (booking.status === 'EXPIRED') {
      return NextResponse.json(
        { error: 'This 10-minute reservation has expired. Please create a new booking to reserve a spot.' },
        { status: 410 }
      );
    }

    if (booking.paymentStatus === 'VERIFIED') {
      return NextResponse.json({ error: 'Payment has already been verified for this booking.' }, { status: 400 });
    }

    // Validate UTR
    const cleanUtr = (utr || '').toString().trim();
    if (!cleanUtr || cleanUtr.length < 6) {
      return NextResponse.json(
        { error: 'Please enter a valid 12-digit UPI Transaction Reference (UTR) number from your payment receipt.' },
        { status: 400 }
      );
    }

    // Prevent duplicate UTR submission across different bookings
    const duplicate = await prisma.booking.findFirst({
      where: {
        paymentUtr: cleanUtr,
        id: { not: booking.id },
        status: { in: ['PENDING_APPROVAL', 'APPROVED'] },
      },
    });

    if (duplicate) {
      return NextResponse.json(
        { error: 'This UTR has already been submitted for another booking. Please check your transaction receipt.' },
        { status: 409 }
      );
    }

    // Update booking to PENDING_APPROVAL
    const updated = await prisma.booking.update({
      where: { id: booking.id },
      data: {
        paymentUtr: cleanUtr,
        paymentScreenshot: screenshotUrl || null,
        paymentStatus: 'SUBMITTED',
        paymentSubmittedAt: new Date(),
        status: 'PENDING_APPROVAL',
      },
    });

    await recalculateRankingsForDate(booking.birthdayDate);

    return NextResponse.json({
      success: true,
      message: 'Payment details submitted successfully! Our team is verifying your payment.',
      booking: updated,
    });
  } catch (error: any) {
    console.error('Error submitting payment:', error);
    return NextResponse.json({ error: error.message || 'Failed to submit payment' }, { status: 500 });
  }
}
