import { NextResponse } from 'next/server';
import { stations, measurements } from '@/lib/data';
import logger from '@/lib/logger';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const {id} = await params;
  const { searchParams } = new URL(req.url);
  const station = stations.find(s => s.id === id);
  logger.info({ params: Object.fromEntries(searchParams) }, 'GET /api/station/[id]');

  try {
  if (!station) {
    return NextResponse.json({ message: 'Not found', code: 404 }, { status: 404 });
  }
  const measurement = measurements.find(m => m.stationId === id);
  logger.debug('Station fetched successfully');
  return NextResponse.json({ data: { station, measurement } });
  } catch (err) {
    logger.error({ err }, 'Failed to fetch stations');
    return NextResponse.json({ message: 'Internal server error', code: 500 }, { status: 500 });
  }
}