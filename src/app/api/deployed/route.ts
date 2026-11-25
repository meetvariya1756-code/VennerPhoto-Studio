import { NextResponse } from 'next/server';
import deployedInfo from '@/lib/deployed.json';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'online',
    deployed: deployedInfo,
  }, {
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  });
}

