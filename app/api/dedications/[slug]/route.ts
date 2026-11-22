import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  try {
    const { slug } = params;

    const dedication = await prisma.booking.findFirst({
      where: {
        slug: slug,
        status: 'APPROVED',
      },
    });

    if (!dedication) {
      return NextResponse.json({ error: 'Dedication not found or not yet approved' }, { status: 404 });
    }

    let parsedPhotos: string[] = [];
    try {
      parsedPhotos = JSON.parse(dedication.photos);
    } catch {
      parsedPhotos = [];
    }

    // Other dedications on the same birthday date
    const peers = await prisma.booking.findMany({
      where: {
        birthdayDate: dedication.birthdayDate,
        status: 'APPROVED',
        id: { not: dedication.id },
      },
      select: {
        id: true,
        slug: true,
        recipientName: true,
        headingTemplate: true,
        customHeading: true,
        ranking: true,
        photos: true,
        senderName: true,
        isAnonymous: true,
      },
      orderBy: { ranking: 'asc' },
    });

    const parsedPeers = peers.map((p) => {
      let ph: string[] = [];
      try {
        ph = JSON.parse(p.photos);
      } catch {}
      return { ...p, photos: ph };
    });

    return NextResponse.json({
      dedication: {
        ...dedication,
        photos: parsedPhotos,
      },
      peers: parsedPeers,
    });
  } catch (error: any) {
    console.error('Error fetching dedication:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
