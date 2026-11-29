import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json(
    { error: 'Media uploads are not supported' },
    { status: 404 }
  );
}
