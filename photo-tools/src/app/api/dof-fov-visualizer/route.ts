import { NextResponse } from 'next/server';

const sensorSizes = {
  'full-frame': { width: 36, height: 24, coc: 0.03 },
  'aps-c': { width: 23.6, height: 15.6, coc: 0.02 },
  'micro-four-thirds': { width: 17.3, height: 13, coc: 0.015 },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const sensor = searchParams.get('sensor');
  const focalLength = searchParams.get('fl');
  const aperture = searchParams.get('ap');
  const distance = searchParams.get('d');

  if (!sensor || !focalLength || !aperture || !distance) {
    return NextResponse.json({ error: 'Missing required query parameters: sensor, fl, ap, d' }, { status: 400 });
  }

  if (!Object.keys(sensorSizes).includes(sensor)) {
    return NextResponse.json({ error: 'Invalid sensor value' }, { status: 400 });
  }

  const selectedSensor = sensorSizes[sensor];
  const f = parseFloat(focalLength);
  const N = parseFloat(aperture);
  const s = parseFloat(distance) * 1000; // convert to mm
  const c = selectedSensor.coc;

  if (isNaN(f) || isNaN(N) || isNaN(s)) {
    return NextResponse.json({ error: 'Invalid numerical values for fl, ap, or d' }, { status: 400 });
  }

  const hyperfocal = (f * f) / (N * c) + f;
  const nearLimit = (s * (hyperfocal - f)) / (hyperfocal + s - 2 * f);
  const farLimit = (s * (hyperfocal - f)) / (hyperfocal - s);
  const totalDof = (farLimit - nearLimit) / 1000; // convert to m

  const fovHorizontal = 2 * Math.atan(selectedSensor.width / (2 * f)) * (180 / Math.PI);
  const fovVertical = 2 * Math.atan(selectedSensor.height / (2 * f)) * (180 / Math.PI);

  const result = {
    dof: {
      near: `${(nearLimit / 1000).toFixed(2)}m`,
      far: `${(farLimit / 1000).toFixed(2)}m`,
      total: `${totalDof.toFixed(2)}m`,
    },
    fov: {
      horizontal: `${fovHorizontal.toFixed(2)}°`,
      vertical: `${fovVertical.toFixed(2)}°`,
    },
  };

  return NextResponse.json(result);
}
