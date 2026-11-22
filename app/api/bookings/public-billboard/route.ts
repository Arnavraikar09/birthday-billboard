import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAllSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

    const settings = await getAllSettings();
    const today = new Date().toISOString().split('T')[0];

    // Find approved dedications for the date
    const where: any = {
      birthdayDate: date,
      status: 'APPROVED',
    };

    // If auto_publish_on_date is true and the date is in the future, don't show to public yet unless previewing today/past
    if (settings.auto_publish_on_date && date > today) {
      // Future dates are not publicly live yet
      return NextResponse.json({ dedications: [] });
    }

    const records = await prisma.booking.findMany({
      where,
      orderBy: { ranking: 'asc' },
    });

    const parsed = records.map((b) => {
      let photos: string[] = [];
      try {
        photos = JSON.parse(b.photos);
      } catch {}
      return {
        id: b.id,
        slug: b.slug,
        recipientName: b.recipientName,
        birthdayDate: b.birthdayDate,
        headingTemplate: b.headingTemplate,
        customHeading: b.customHeading,
        message: b.message,
        senderName: b.senderName,
        isAnonymous: b.isAnonymous,
        photos,
        ranking: b.ranking,
      };
    });

    return NextResponse.json({ dedications: parsed });
  } catch (error: any) {
    console.error('Error fetching public billboard:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
