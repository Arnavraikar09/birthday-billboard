import { prisma } from './prisma';
import { getTodayIST, getBookableDatesIST, isDateBookableIST, formatDateLabelIST } from './date-utils';
import crypto from 'crypto';

export type BookingStatus =
  | 'PENDING_PAYMENT'
  | 'PENDING_VERIFICATION'
  | 'CONFIRMED'
  | 'PUBLISHED'
  | 'EXPIRED'
  | 'CANCELLED';

export type PaymentStatus =
  | 'UNPAID'
  | 'SUBMITTED'
  | 'VERIFIED'
  | 'FAILED';

export type DateAvailabilityStatus =
  | 'AVAILABLE'
  | 'TEMPORARILY_RESERVED'
  | 'PENDING_VERIFICATION'
  | 'CONFIRMED';

export interface DateAvailabilityResult {
  date: string;
  relativeLabel: string;
  formattedDate: string;
  dayOfWeek: string;
  status: DateAvailabilityStatus;
  statusLabel: string;
  isAvailable: boolean;
  activeBookingId?: string;
  expiresAt?: string;
}

/**
 * Cleans up overdue PENDING_PAYMENT reservations.
 * If 10 minutes pass without customer clicking "I've Paid", release the date.
 * Once a booking enters PENDING_VERIFICATION, it is NEVER expired automatically.
 */
export async function cleanupExpiredReservations(targetDate?: string): Promise<number> {
  const now = new Date();
  const whereClause: any = {
    status: 'PENDING_PAYMENT',
    paymentStatus: 'UNPAID',
    reservationExpiresAt: {
      lte: now,
    },
  };

  if (targetDate) {
    whereClause.birthdayDate = targetDate;
  }

  const result = await prisma.booking.updateMany({
    where: whereClause,
    data: {
      status: 'EXPIRED',
    },
  });

  return result.count;
}

/**
 * Checks the single date's availability status against database rules.
 */
export async function getDateAvailability(dateStr: string): Promise<DateAvailabilityResult> {
  // Clean up any overdue reservations for this date first
  await cleanupExpiredReservations(dateStr);

  const { relativeLabel, formattedDate, dayOfWeek } = formatDateLabelIST(dateStr);

  const activeBooking = await prisma.booking.findFirst({
    where: {
      birthdayDate: dateStr,
      status: {
        in: ['PENDING_PAYMENT', 'PENDING_VERIFICATION', 'CONFIRMED', 'PUBLISHED'],
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const now = new Date();

  if (!activeBooking) {
    return {
      date: dateStr,
      relativeLabel,
      formattedDate,
      dayOfWeek,
      status: 'AVAILABLE',
      statusLabel: 'Available',
      isAvailable: true,
    };
  }

  if (activeBooking.status === 'PENDING_PAYMENT') {
    if (activeBooking.reservationExpiresAt > now) {
      return {
        date: dateStr,
        relativeLabel,
        formattedDate,
        dayOfWeek,
        status: 'TEMPORARILY_RESERVED',
        statusLabel: 'Temporarily Reserved',
        isAvailable: false,
        activeBookingId: activeBooking.bookingCode,
        expiresAt: activeBooking.reservationExpiresAt.toISOString(),
      };
    } else {
      // Overdue, mark as expired and treat as available
      await prisma.booking.update({
        where: { id: activeBooking.id },
        data: { status: 'EXPIRED' },
      });
      return {
        date: dateStr,
        relativeLabel,
        formattedDate,
        dayOfWeek,
        status: 'AVAILABLE',
        statusLabel: 'Available',
        isAvailable: true,
      };
    }
  }

  if (activeBooking.status === 'PENDING_VERIFICATION') {
    return {
      date: dateStr,
      relativeLabel,
      formattedDate,
      dayOfWeek,
      status: 'PENDING_VERIFICATION',
      statusLabel: 'Payment Verification Pending',
      isAvailable: false,
      activeBookingId: activeBooking.bookingCode,
    };
  }

  // CONFIRMED or PUBLISHED
  return {
    date: dateStr,
    relativeLabel,
    formattedDate,
    dayOfWeek,
    status: 'CONFIRMED',
    statusLabel: 'Confirmed / Booked',
    isAvailable: false,
    activeBookingId: activeBooking.bookingCode,
  };
}

/**
 * Returns availability for the two permitted booking dates: Tomorrow and Day After Tomorrow (IST).
 */
export async function getHomepageDatesAvailability(): Promise<{
  today: string;
  dates: DateAvailabilityResult[];
}> {
  const { today, tomorrow, dayAfterTomorrow } = getBookableDatesIST();

  const [tomorrowStatus, dayAfterStatus] = await Promise.all([
    getDateAvailability(tomorrow),
    getDateAvailability(dayAfterTomorrow),
  ]);

  return {
    today,
    dates: [tomorrowStatus, dayAfterStatus],
  };
}

export interface CreateReservationInput {
  recipientName: string;
  birthdayDate: string;
  headingTemplate?: string;
  customHeading?: string | null;
  message: string;
  senderName?: string | null;
  isAnonymous?: boolean;
  customerEmail: string;
}

/**
 * Creates a temporary 10-minute reservation atomically.
 * Prevents double bookings and enforces booking window rules.
 */
export async function createTemporaryReservation(input: CreateReservationInput) {
  const { recipientName, birthdayDate, headingTemplate, customHeading, message, senderName, isAnonymous, customerEmail } = input;

  // 1. Validation
  if (!recipientName || recipientName.trim().length < 2) {
    throw new Error('Please enter a valid recipient name (at least 2 characters).');
  }

  if (recipientName.trim().length > 70) {
    throw new Error('Recipient name is too long (maximum 70 characters).');
  }

  if (!customerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
    throw new Error('Please enter a valid email address for booking updates and confirmation.');
  }

  if (!isDateBookableIST(birthdayDate)) {
    throw new Error('You can only book Tomorrow or the Day After Tomorrow (IST). Same-day and distant future dates are not allowed.');
  }

  if (!message || message.trim().length < 10) {
    throw new Error('Birthday dedication message must be at least 10 characters.');
  }

  if (message.trim().length > 400) {
    throw new Error('Birthday dedication message exceeds the limit of 400 characters.');
  }

  const now = new Date();
  const tenMinutesMs = 10 * 60 * 1000;
  const reservationExpiresAt = new Date(now.getTime() + tenMinutesMs);

  // 2. Atomic Database Transaction
  const booking = await prisma.$transaction(async (tx) => {
    // Clean up any expired reservations on this date inside the transaction
    await tx.booking.updateMany({
      where: {
        birthdayDate,
        status: 'PENDING_PAYMENT',
        paymentStatus: 'UNPAID',
        reservationExpiresAt: { lte: now },
      },
      data: { status: 'EXPIRED' },
    });

    // Check for existing active booking
    const activeBooking = await tx.booking.findFirst({
      where: {
        birthdayDate,
        status: {
          in: ['PENDING_PAYMENT', 'PENDING_VERIFICATION', 'CONFIRMED', 'PUBLISHED'],
        },
      },
    });

    if (activeBooking) {
      if (activeBooking.status === 'PENDING_PAYMENT' && activeBooking.reservationExpiresAt <= now) {
        // Expired, mark it and continue
        await tx.booking.update({
          where: { id: activeBooking.id },
          data: { status: 'EXPIRED' },
        });
      } else {
        throw new Error(`The date ${birthdayDate} was just reserved or booked by another customer. Please choose the other available date.`);
      }
    }

    // Generate unique code & slug
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const bookingCode = `BDAY-${randomSuffix}`;
    const hash = crypto.randomBytes(3).toString('hex');
    const slug = `dedication-${birthdayDate.replace(/-/g, '')}-${hash}`;

    return tx.booking.create({
      data: {
        bookingCode,
        slug,
        recipientName: recipientName.trim(),
        birthdayDate,
        headingTemplate: headingTemplate || 'Today is the birthday of my beta',
        customHeading: customHeading ? customHeading.trim() : null,
        message: message.trim(),
        senderName: isAnonymous ? null : (senderName ? senderName.trim() : 'A Close Friend'),
        isAnonymous: Boolean(isAnonymous),
        customerEmail: customerEmail.trim().toLowerCase(),
        amount: 75,
        status: 'PENDING_PAYMENT',
        paymentStatus: 'UNPAID',
        reservationExpiresAt,
        approvalStatus: 'PENDING',
      },
    });
  });

  return { booking, reservationExpiresAt };
}

/**
 * Customer clicks "I've Paid".
 * Verifies 10-minute window hasn't expired and moves booking to PENDING_VERIFICATION.
 * Once in PENDING_VERIFICATION, it is preserved indefinitely until admin manual action.
 */
export async function submitCustomerPayment(bookingIdOrCode: string) {
  const now = new Date();

  return prisma.$transaction(async (tx) => {
    const booking = await tx.booking.findFirst({
      where: {
        OR: [{ id: bookingIdOrCode }, { bookingCode: bookingIdOrCode }],
      },
    });

    if (!booking) {
      throw new Error('Booking not found.');
    }

    // Idempotent: If already clicked "I've Paid"
    if (booking.status === 'PENDING_VERIFICATION' && booking.paymentStatus === 'SUBMITTED') {
      return booking;
    }

    if (booking.status === 'CONFIRMED' || booking.status === 'PUBLISHED') {
      return booking;
    }

    if (booking.status === 'EXPIRED') {
      throw new Error('Your 10-minute reservation expired before payment submission. The date has been released. Please create a new booking.');
    }

    if (booking.status === 'CANCELLED') {
      throw new Error('This booking was cancelled.');
    }

    if (booking.status !== 'PENDING_PAYMENT') {
      throw new Error(`Cannot submit payment for booking in ${booking.status} status.`);
    }

    // Check timer
    if (booking.reservationExpiresAt < now) {
      await tx.booking.update({
        where: { id: booking.id },
        data: { status: 'EXPIRED' },
      });
      throw new Error('Your 10-minute reservation has expired. The date has been released. Please start a new booking.');
    }

    // Update to PENDING_VERIFICATION indefinitely
    return tx.booking.update({
      where: { id: booking.id },
      data: {
        status: 'PENDING_VERIFICATION',
        paymentStatus: 'SUBMITTED',
        paymentSubmittedAt: now,
      },
    });
  });
}

/**
 * Admin manually marks incoming ₹75 payment as verified.
 */
export async function verifyPaymentByAdmin(bookingId: string) {
  const now = new Date();

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
  });

  if (!booking) {
    throw new Error('Booking not found.');
  }

  if (booking.status === 'CANCELLED' || booking.status === 'EXPIRED') {
    throw new Error(`Cannot verify a booking that is ${booking.status}.`);
  }

  return prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: 'CONFIRMED',
      paymentStatus: 'VERIFIED',
      paymentVerifiedAt: now,
      approvalStatus: 'APPROVED',
      approvedAt: now,
    },
  });
}

/**
 * Admin cancels a booking and releases the date.
 */
export async function cancelBookingByAdmin(bookingId: string, reason?: string) {
  const now = new Date();

  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
  });

  if (!booking) {
    throw new Error('Booking not found.');
  }

  return prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: 'CANCELLED',
      paymentStatus: 'FAILED',
      cancelledAt: now,
      rejectionReason: reason || 'Cancelled by admin',
      isPublished: false,
      ranking: null,
    },
  });
}

/**
 * Fetches today's single published/confirmed dedication for the main public billboard.
 * Scheduled in IST.
 */
export async function getTodayBillboardDedication() {
  const todayIST = getTodayIST();

  const dedication = await prisma.booking.findFirst({
    where: {
      birthdayDate: todayIST,
      status: {
        in: ['CONFIRMED', 'PUBLISHED'],
      },
      paymentStatus: 'VERIFIED',
    },
    orderBy: { createdAt: 'asc' },
  });

  if (!dedication) return null;

  // Auto-mark as PUBLISHED on its birthday date if still in CONFIRMED
  if (dedication.status === 'CONFIRMED') {
    await prisma.booking.update({
      where: { id: dedication.id },
      data: {
        status: 'PUBLISHED',
        isPublished: true,
        publishedAt: new Date(),
        ranking: 1,
      },
    });
  }

  return dedication;
}
