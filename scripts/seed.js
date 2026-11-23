const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial site configurations for Happy Birthday Beta (1 Person Per Day, ₹75)...');

  const defaultSettings = [
    { key: 'price_inr', value: '75', description: 'Price in INR per dedication slot' },
    { key: 'max_slots_per_day', value: '1', description: 'Strictly 1 dedication per date' },
    { key: 'reservation_timeout_minutes', value: '10', description: 'Minutes to pay and submit UTR' },
    { key: 'upi_vpa', value: 'happybirthdaybeta@upi', description: 'UPI ID for payments' },
    { key: 'upi_payee_name', value: 'Happy Birthday Beta', description: 'Payee Name' },
    { key: 'upi_qr_image', value: '', description: 'Custom static QR URL' },
    {
      key: 'upi_instructions',
      value: '1. Scan the QR code or tap "Pay via UPI App" on your phone.\n2. Confirm the payment of ₹75.\n3. Note down the 12-digit UTR / UPI Ref ID from your receipt.\n4. Enter the 12-digit UTR below and click "Confirm Payment".',
      description: 'Instructions shown to users on checkout'
    },
    { key: 'site_title', value: 'Happy Birthday Beta - The Digital Birthday Billboard', description: 'Website title' },
    { key: 'hero_headline', value: 'Today is the birthday of my beta', description: 'Headline' },
    { key: 'hero_subheadline', value: '1 day = 1 beta only. Dedicate the whole public billboard screen exclusively to your friend.', description: 'Subheadline' },
    { key: 'max_photos_per_booking', value: '4', description: 'Maximum photos user can upload' },
    { key: 'max_message_length', value: '600', description: 'Maximum characters' },
    { key: 'archive_enabled', value: 'false', description: 'Wall of Fame disabled' },
    { key: 'auto_publish_on_date', value: 'true', description: 'Auto-publish on date' },
    { key: 'announcement_banner', value: '🔥 1 Date = 1 Beta Only! Entire billboard for just ₹75.', description: 'Announcement text' },
    { key: 'announcement_banner_enabled', value: 'true', description: 'Show announcement' }
  ];

  for (const s of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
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
  }

  const today = new Date().toISOString().split('T')[0];

  // Clean out any extra bookings for today, keeping only 1 for Rahul Patil
  await prisma.booking.deleteMany({
    where: {
      OR: [
        { birthdayDate: today },
        { bookingCode: 'BDAY-75001' },
        { slug: 'rahul-patil-birthday-beta' }
      ]
    }
  });

  // Seed Today's single exclusive billboard dedication: Rahul Patil, wished by Vijay
  await prisma.booking.create({
    data: {
      bookingCode: 'BDAY-75001',
      slug: 'rahul-patil-birthday-beta',
      recipientName: 'Rahul Patil',
      birthdayDate: today,
      headingTemplate: 'Happy Birthday to the Best Beta',
      customHeading: 'Happy Birthday to the Best Beta',
      message: 'Happy Birthday Rahul bhai ❤️ Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately. 😂',
      senderName: 'Vijay',
      isAnonymous: false,
      photos: '[]', // NO stock or AI images!
      amount: 75,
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

  console.log('Seeding updated successfully: Rahul Patil, wished by Vijay, ₹75 fee, 1 person per day!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
