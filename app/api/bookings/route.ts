import { NextRequest, NextResponse } from 'next/server';
import {
  getDateAvailability,
  getHomepageDatesAvailability,
  createTemporaryReservation,
} from '@/lib/booking-service';

export const dynamic = 'force-dynamic';

/**
 * GET /api/bookings
 * - If ?date=YYYY-MM-DD: checks availability for single date (does NOT reserve or start timer).
 * - Otherwise: returns the availability of Tomorrow and Day After Tomorrow (IST).
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const dateParam = searchParams.get('date');

    if (dateParam) {
      const result = await getDateAvailability(dateParam);
      return NextResponse.json(result);
    }

    const twoDays = await getHomepageDatesAvailability();
    return NextResponse.json(twoDays);
  } catch (error: any) {
    console.error('Error checking availability:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to check date availability.' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/bookings
 * Customer submits dedication form and clicks "Proceed to Payment".
 * Atomically creates a 10-minute temporary reservation.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      recipientName,
      birthdayDate,
      headingTemplate,
      customHeading,
      message,
      senderName,
      isAnonymous,
      customerEmail,
    } = body;

    const result = await createTemporaryReservation({
      recipientName,
      birthdayDate,
      headingTemplate,
      customHeading,
      message,
      senderName,
      isAnonymous,
      customerEmail,
    });

    return NextResponse.json({
      success: true,
      booking: result.booking,
      bookingCode: result.booking.bookingCode,
      bookingId: result.booking.id,
      reservationExpiresAt: result.reservationExpiresAt.toISOString(),
      redirectUrl: `/checkout/${result.booking.bookingCode}`,
    });
  } catch (error: any) {
    console.error('Reservation creation error:', error);
    const isConflict = error.message?.includes('reserved') || error.message?.includes('booked') || error.message?.includes('available');
    return NextResponse.json(
      { error: error.message || 'Failed to create reservation.' },
      { status: isConflict ? 409 : 400 }
    );
  }
}
