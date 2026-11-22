const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial site configurations for Happy Birthday Beta...');

  const defaultSettings = [
    { key: 'price_inr', value: '99', description: 'Price in INR per dedication slot' },
    { key: 'max_slots_per_day', value: '5', description: 'Maximum approved dedications allowed per date' },
    { key: 'reservation_timeout_minutes', value: '10', description: 'Minutes a user has to pay and enter UTR before slot expires' },
    { key: 'upi_vpa', value: 'happybirthdaybeta@upi', description: 'Merchant / Team UPI ID for payments' },
    { key: 'upi_payee_name', value: 'Happy Birthday Beta', description: 'Payee Name displayed on UPI apps' },
    { key: 'upi_qr_image', value: '', description: 'Optional custom static QR code image URL or leave blank for dynamic QR' },
    {
      key: 'upi_instructions',
      value: '1. Scan the QR code or tap "Pay via UPI App" on your phone.\n2. Confirm the payment of ₹99.\n3. Note down the 12-digit UTR / UPI Ref ID from your receipt.\n4. Enter the 12-digit UTR below and click "Confirm Payment".',
      description: 'Instructions shown to users on the payment checkout page'
    },
    { key: 'site_title', value: 'Happy Birthday Beta - The Digital Birthday Billboard', description: 'Website title' },
    { key: 'hero_headline', value: 'Today is the birthday of my beta', description: 'Main hero headline on billboard' },
    { key: 'hero_subheadline', value: 'Because normal birthday cards are boring. Dedicate an entire public billboard screen to celebrate your favourite beta.', description: 'Hero subheadline' },
    { key: 'max_photos_per_booking', value: '4', description: 'Maximum photos user can upload' },
    { key: 'max_message_length', value: '600', description: 'Maximum characters for personalized message' },
    { key: 'archive_enabled', value: 'true', description: 'Whether the public archive is visible and searchable' },
    { key: 'auto_publish_on_date', value: 'true', description: 'Whether approved dedications go live automatically on their birthday' },
    { key: 'announcement_banner', value: '🎉 Today\'s Billboard is live! Book a screen for your beta\'s upcoming birthday.', description: 'Announcement banner text' },
    { key: 'announcement_banner_enabled', value: 'true', description: 'Show/hide announcement banner' }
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
    console.log('Created default admin: username "admin", password "Admin@12345"');
  }

  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  // Update or create today's #1 Spotlight Crown
  const existingToday = await prisma.booking.findFirst({
    where: { birthdayDate: today, ranking: 1 }
  });

  if (existingToday) {
    await prisma.booking.update({
      where: { id: existingToday.id },
      data: {
        recipientName: 'Jatin Abrol',
        headingTemplate: 'Today is the birthday of my beta',
        customHeading: 'birthday of my beta',
        message: 'Happy Birthday Jatin bhai ❤️ Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately. 😂',
        senderName: 'Harsh',
        isAnonymous: false,
        status: 'APPROVED',
        isPublished: true,
      }
    });
  } else {
    await prisma.booking.create({
      data: {
        bookingCode: 'BDAY-10001',
        slug: 'jatin-abrol-my-beta',
        recipientName: 'Jatin Abrol',
        birthdayDate: today,
        headingTemplate: 'Today is the birthday of my beta',
        customHeading: 'birthday of my beta',
        message: 'Happy Birthday Jatin bhai ❤️ Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately. 😂',
        senderName: 'Harsh',
        isAnonymous: false,
        photos: JSON.stringify([
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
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
  }

  // Ensure slot #2
  const slot2 = await prisma.booking.findFirst({
    where: { birthdayDate: today, ranking: 2 }
  });

  if (slot2) {
    await prisma.booking.update({
      where: { id: slot2.id },
      data: {
        recipientName: 'Priya Kapoor',
        headingTemplate: 'Happy birthday to my favourite beta',
        customHeading: 'Ek saal aur bada ho gaya mera beta',
        message: 'Wishing the drama queen of our group a very Happy Birthday! Thanks for turning everyday mild inconveniences into an Oscar-winning performance. Love you 3000! 💅✨',
        senderName: 'Ananya & Riya',
        isAnonymous: false,
        status: 'APPROVED',
        isPublished: true,
      }
    });
  }

  console.log('Seeding updated successfully for Happy Birthday Beta!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
