import { NextResponse } from 'next/server';
import { parseShutterSpeed } from '@/lib/utils';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const baseShutterSpeed = searchParams.get('ss');
  const ndFilter = searchParams.get('nd');

  if (!baseShutterSpeed || !ndFilter) {
    return NextResponse.json({ error: 'Missing required query parameters: ss, nd' }, { status: 400 });
  }

  const shutterSpeed = parseShutterSpeed(baseShutterSpeed);
  const ndStops = parseInt(ndFilter, 10);

  if (isNaN(shutterSpeed) || isNaN(ndStops)) {
    return NextResponse.json({ error: 'Invalid input values' }, { status: 400 });
  }

  const newShutterSpeed = shutterSpeed * Math.pow(2, ndStops);

  let result;
  if (newShutterSpeed < 1) {
    result = `1/${Math.round(1 / newShutterSpeed)}s`;
  } else {
    result = `${Math.round(newShutterSpeed * 100) / 100}s`;
  }

  return NextResponse.json({ calculatedShutterSpeed: result });
}
