const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial site configurations...');

  const defaultSettings = [
    { key: 'price_inr', value: '99', description: 'Price in INR per dedication slot' },
    { key: 'max_slots_per_day', value: '5', description: 'Maximum approved dedications allowed per date' },
    { key: 'reservation_timeout_minutes', value: '10', description: 'Minutes a user has to pay and enter UTR before slot expires' },
    { key: 'upi_vpa', value: 'roastandtoast@upi', description: 'Merchant / Team UPI ID for payments' },
    { key: 'upi_payee_name', value: 'Roast & Toast Media', description: 'Payee Name displayed on UPI apps' },
    { key: 'upi_qr_image', value: '', description: 'Optional custom static QR code image URL or leave blank for dynamic QR' },
    {
      key: 'upi_instructions',
      value: '1. Scan the QR code or tap "Pay via UPI App" on your phone.\n2. Confirm the payment of ₹99.\n3. Note down the 12-digit UTR / UPI Ref ID from your receipt.\n4. Enter the 12-digit UTR below and click "Confirm Payment".',
      description: 'Instructions shown to users on the payment checkout page'
    },
    { key: 'site_title', value: 'Roast & Toast - The Digital Birthday Billboard', description: 'Website title' },
    { key: 'hero_headline', value: 'The Digital Birthday Billboard That Roasts Your Best Friends', description: 'Main hero headline on homepage' },
    { key: 'hero_subheadline', value: 'Normal greeting cards get thrown away. A public digital billboard roast? That stays immortal.', description: 'Hero subheadline' },
    { key: 'max_photos_per_booking', value: '4', description: 'Maximum photos user can upload' },
    { key: 'max_message_length', value: '600', description: 'Maximum characters for personalized message' },
    { key: 'archive_enabled', value: 'true', description: 'Whether the public archive is visible and searchable' },
    { key: 'auto_publish_on_date', value: 'true', description: 'Whether approved dedications go live automatically on their birthday' },
    { key: 'announcement_banner', value: '🔥 Spots for upcoming dates are filling fast! First 5 bookings per day only.', description: 'Announcement banner text' },
    { key: 'announcement_banner_enabled', value: 'true', description: 'Show/hide announcement banner' }
  ];

  for (const s of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s
    });
  }

  // Create default admin user
  const adminUsername = 'admin';
  const existingAdmin = await prisma.adminUser.findUnique({
    where: { username: adminUsername }
  });

  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('Admin@12345', salt);
    await prisma.adminUser.create({
      data: {
        username: adminUsername,
        passwordHash,
        name: 'Billboard Team Admin'
      }
    });
    console.log('Created default admin: username "admin", password "Admin@12345"');
  }

  // Seed sample demo birthday dedications for today and previous dates for instant out-of-the-box demonstration!
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  const sampleCount = await prisma.booking.count();
  if (sampleCount === 0) {
    console.log('Seeding demo dedications for today and yesterday...');

    // 1. Today's #1 Crown Spotlight
    await prisma.booking.create({
      data: {
        bookingCode: 'BDAY-70192',
        slug: 'rohit-sharma-the-sleeping-legend',
        recipientName: 'Rohit "The Slacker" Sharma',
        birthdayDate: today,
        headingTemplate: 'Certified Legend & Professional Slacker',
        customHeading: 'Official CEO of "5 More Minutes"',
        message: 'Happy 24th Birthday Rohit! May your WiFi be fast, your meetings be emails, and your excuses for showing up late remain legendary. Nobody in this squad has mastered the art of doing absolutely nothing with so much confidence like you. Stay unmatched bro! 🎂🔥',
        senderName: 'The Boyz Squad (Aryan & Kabir)',
        isAnonymous: false,
        photos: JSON.stringify([
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80'
        ]),
        amount: 99,
        status: 'APPROVED',
        reservationExpiresAt: new Date(Date.now() + 864000000),
        paymentStatus: 'VERIFIED',
        paymentUtr: '439201928374',
        paymentSubmittedAt: new Date(),
        paymentVerifiedAt: new Date(),
        approvalStatus: 'APPROVED',
        approvedAt: new Date(),
        ranking: 1,
        isPublished: true
      }
    });

    // 2. Today's #2 Slot
    await prisma.booking.create({
      data: {
        bookingCode: 'BDAY-70193',
        slug: 'priya-kapoor-drama-queen',
        recipientName: 'Priya Kapoor',
        birthdayDate: today,
        headingTemplate: 'Proud Sponsor of Bad Decisions & Good Stories',
        customHeading: 'Queen of Unnecessary Gossip',
        message: 'Wishing the drama queen of our group a very Happy Birthday! Thanks for turning everyday mild inconveniences into an Oscar-winning performance. Love you 3000! 💅✨',
        senderName: 'Ananya & Riya',
        isAnonymous: false,
        photos: JSON.stringify([
          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'
        ]),
        amount: 99,
        status: 'APPROVED',
        reservationExpiresAt: new Date(Date.now() + 864000000),
        paymentStatus: 'VERIFIED',
        paymentUtr: '439201928375',
        paymentSubmittedAt: new Date(),
        paymentVerifiedAt: new Date(),
        approvalStatus: 'APPROVED',
        approvedAt: new Date(),
        ranking: 2,
        isPublished: true
      }
    });

    // 3. Yesterday's #1 Spot in the Wall of Fame Archive
    await prisma.booking.create({
      data: {
        bookingCode: 'BDAY-70190',
        slug: 'vikram-mehta-aging-like-milk',
        recipientName: 'Vikram "Vicky" Mehta',
        birthdayDate: yesterday,
        headingTemplate: 'Officially Too Old For This Shit',
        customHeading: 'Aging Like Fine Milk in the Sun',
        message: 'Happy Quarter-Century Vicky! Another year closer to buying knee braces and complaining about back pain. Keep spreading chaos everywhere you step foot! 🍾🎉',
        senderName: 'Anonymous Admirer',
        isAnonymous: true,
        photos: JSON.stringify([
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'
        ]),
        amount: 99,
        status: 'APPROVED',
        reservationExpiresAt: new Date(Date.now() + 864000000),
        paymentStatus: 'VERIFIED',
        paymentUtr: '439201928370',
        paymentSubmittedAt: new Date(),
        paymentVerifiedAt: new Date(),
        approvalStatus: 'APPROVED',
        approvedAt: new Date(),
        ranking: 1,
        isPublished: true
      }
    });
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
