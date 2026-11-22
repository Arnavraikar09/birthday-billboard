import { prisma } from './prisma';

export interface SiteSettingsMap {
  price_inr: number;
  max_slots_per_day: number;
  reservation_timeout_minutes: number;
  upi_vpa: string;
  upi_payee_name: string;
  upi_qr_image: string;
  upi_instructions: string;
  site_title: string;
  hero_headline: string;
  hero_subheadline: string;
  max_photos_per_booking: number;
  max_message_length: number;
  archive_enabled: boolean;
  auto_publish_on_date: boolean;
  announcement_banner: string;
  announcement_banner_enabled: boolean;
}

const DEFAULT_SETTINGS: SiteSettingsMap = {
  price_inr: 99,
  max_slots_per_day: 5,
  reservation_timeout_minutes: 10,
  upi_vpa: 'roastandtoast@upi',
  upi_payee_name: 'Roast & Toast Media',
  upi_qr_image: '',
  upi_instructions:
    '1. Scan the QR code or tap "Pay via UPI App" on your phone.\n2. Confirm the payment of ₹99.\n3. Note down the 12-digit UTR / UPI Ref ID from your receipt.\n4. Enter the 12-digit UTR below and click "Confirm Payment".',
  site_title: 'Roast & Toast - The Digital Birthday Billboard',
  hero_headline: 'The Digital Birthday Billboard That Roasts Your Best Friends',
  hero_subheadline:
    'Normal greeting cards get thrown away. A public digital billboard roast? That stays immortal.',
  max_photos_per_booking: 4,
  max_message_length: 600,
  archive_enabled: true,
  auto_publish_on_date: true,
  announcement_banner: '🔥 Spots for upcoming dates are filling fast! First 5 bookings per day only.',
  announcement_banner_enabled: true,
};

export async function getAllSettings(): Promise<SiteSettingsMap> {
  try {
    const records = await prisma.siteSetting.findMany();
    const map = { ...DEFAULT_SETTINGS } as Record<string, any>;

    for (const r of records) {
      if (r.key === 'price_inr' || r.key === 'max_slots_per_day' || r.key === 'reservation_timeout_minutes' || r.key === 'max_photos_per_booking' || r.key === 'max_message_length') {
        map[r.key] = parseInt(r.value, 10) || DEFAULT_SETTINGS[r.key as keyof SiteSettingsMap];
      } else if (r.key === 'archive_enabled' || r.key === 'auto_publish_on_date' || r.key === 'announcement_banner_enabled') {
        map[r.key] = r.value === 'true';
      } else {
        map[r.key] = r.value;
      }
    }

    return map as unknown as SiteSettingsMap;
  } catch (error) {
    console.error('Error reading site settings, falling back to defaults:', error);
    return DEFAULT_SETTINGS;
  }
}

export async function updateSetting(key: string, value: string, description?: string): Promise<void> {
  await prisma.siteSetting.upsert({
    where: { key },
    update: { value, ...(description ? { description } : {}) },
    create: { key, value, description },
  });
}
