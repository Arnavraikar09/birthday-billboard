import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';
import { getSlotAvailability, recalculateRankingsForDate } from '@/lib/rankings';
import crypto from 'crypto';

export const dynamic = 'force-dynamic';

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .substring(0, 40);
}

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
      photos,
    } = body;

    // 1. Validation
    if (!recipientName || recipientName.trim().length < 2) {
      return NextResponse.json({ error: 'Please enter a valid recipient name (at least 2 characters).' }, { status: 400 });
    }

    if (!birthdayDate || !/^\d{4}-\d{2}-\d{2}$/.test(birthdayDate)) {
      return NextResponse.json({ error: 'Please select a valid birthday date.' }, { status: 400 });
    }

    const settings = await getAllSettings();

    if (!message || message.trim().length < 10) {
      return NextResponse.json({ error: 'Personalised message must be at least 10 characters.' }, { status: 400 });
    }

    if (message.length > settings.max_message_length) {
      return NextResponse.json(
        { error: `Message exceeds the limit of ${settings.max_message_length} characters.` },
        { status: 400 }
      );
    }

    const parsedPhotos = Array.isArray(photos) ? photos : [];
    if (parsedPhotos.length > settings.max_photos_per_booking) {
      return NextResponse.json(
        { error: `Maximum ${settings.max_photos_per_booking} photos allowed.` },
        { status: 400 }
      );
    }

    // 2. Date capacity check
    const availability = await getSlotAvailability(birthdayDate);
    if (availability.isSoldOut) {
      return NextResponse.json(
        {
          error: `Sorry, all ${availability.maxSlots} slots for ${birthdayDate} are currently reserved or booked! Please pick another date.`,
        },
        { status: 409 }
      );
    }

    // 3. Generate Codes
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const bookingCode = `BDAY-${randomSuffix}`;

    const baseSlug = slugify(recipientName);
    const uniqueHash = crypto.randomBytes(3).toString('hex');
    const slug = `${baseSlug || 'friend'}-${birthdayDate.replace(/-/g, '')}-${uniqueHash}`;

    // Reservation expiry
    const timeoutMs = settings.reservation_timeout_minutes * 60 * 1000;
    const reservationExpiresAt = new Date(Date.now() + timeoutMs);

    // 4. Create in DB
    const newBooking = await prisma.booking.create({
      data: {
        bookingCode,
        slug,
        recipientName: recipientName.trim(),
        birthdayDate,
        headingTemplate: headingTemplate || 'Certified Legend & Professional Slacker',
        customHeading: customHeading ? customHeading.trim() : null,
        message: message.trim(),
        senderName: isAnonymous ? null : (senderName ? senderName.trim() : 'A Close Friend'),
        isAnonymous: Boolean(isAnonymous),
        photos: JSON.stringify(parsedPhotos),
        amount: settings.price_inr,
        status: 'PENDING_PAYMENT',
        paymentStatus: 'UNPAID',
        reservationExpiresAt,
        approvalStatus: 'PENDING',
      },
    });

    // 5. Update rankings for the date
    await recalculateRankingsForDate(birthdayDate);

    // Fetch refreshed ranking
    const refreshed = await prisma.booking.findUnique({
      where: { id: newBooking.id },
      select: { ranking: true },
    });

    return NextResponse.json({
      success: true,
      bookingCode,
      slug,
      ranking: refreshed?.ranking,
      expiresAt: reservationExpiresAt.toISOString(),
      amount: settings.price_inr,
      redirectUrl: `/checkout/${bookingCode}`,
    });
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return NextResponse.json({ error: error.message || 'Failed to create booking' }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date');

    if (!date) {
      return NextResponse.json({ error: 'Date query parameter is required' }, { status: 400 });
    }

    const availability = await getSlotAvailability(date);
    return NextResponse.json(availability);
  } catch (error: any) {
    console.error('Error querying bookings:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
