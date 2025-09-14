"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import DofFovVisualization from '@/components/DofFovVisualization';

const sensorSizes = {
  'full-frame': { width: 36, height: 24, coc: 0.03 },
  'aps-c': { width: 23.6, height: 15.6, coc: 0.02 },
  'micro-four-thirds': { width: 17.3, height: 13, coc: 0.015 },
};

const DofFovVisualizerPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [sensor, setSensor] = useState(searchParams.get('sensor') || 'full-frame');
  const [focalLength, setFocalLength] = useState(parseFloat(searchParams.get('fl') || '50'));
  const [aperture, setAperture] = useState(parseFloat(searchParams.get('ap') || '2.8'));
  const [distance, setDistance] = useState(parseFloat(searchParams.get('d') || '5'));

  useEffect(() => {
    const params = new URLSearchParams();
    params.set('sensor', sensor);
    params.set('fl', focalLength.toString());
    params.set('ap', aperture.toString());
    params.set('d', distance.toString());
    router.replace(`?${params.toString()}`);
  }, [sensor, focalLength, aperture, distance, router]);

  const { dof, fov } = useMemo(() => {
    const selectedSensor = sensorSizes[sensor];
    const f = focalLength;
    const N = aperture;
    const s = distance * 1000; // convert to mm
    const c = selectedSensor.coc;

    const hyperfocal = (f * f) / (N * c) + f;
    const nearLimit = (s * (hyperfocal - f)) / (hyperfocal + s - 2 * f);
    const farLimit = (s * (hyperfocal - f)) / (hyperfocal - s);
    const totalDof = (farLimit - nearLimit) / 1000; // convert to m

    const fovHorizontal = 2 * Math.atan(selectedSensor.width / (2 * f)) * (180 / Math.PI);
    const fovVertical = 2 * Math.atan(selectedSensor.height / (2 * f)) * (180 / Math.PI);

    return {
      dof: {
        near: (nearLimit / 1000).toFixed(2),
        far: (farLimit / 1000).toFixed(2),
        total: totalDof.toFixed(2),
      },
      fov: {
        horizontal: fovHorizontal.toFixed(2),
        vertical: fovVertical.toFixed(2),
      },
    };
  }, [sensor, focalLength, aperture, distance]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-center">DOF/FOV Visualizer</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label htmlFor="sensor-size" className="block text-sm font-medium text-gray-400">
            Sensor Size
          </label>
          <select
            id="sensor-size"
            value={sensor}
            onChange={(e) => setSensor(e.target.value)}
            className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="full-frame">Full Frame</option>
            <option value="aps-c">APS-C</option>
            <option value="micro-four-thirds">Micro Four Thirds</option>
          </select>
        </div>
        <div>
          <label htmlFor="focal-length" className="block text-sm font-medium text-gray-400">
            Focal Length (mm)
          </label>
          <input
            type="number"
            id="focal-length"
            value={focalLength}
            onChange={(e) => setFocalLength(parseFloat(e.target.value))}
            className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="aperture" className="block text-sm font-medium text-gray-400">
            Aperture (f-stop)
          </label>
          <input
            type="number"
            id="aperture"
            step="0.1"
            value={aperture}
            onChange={(e) => setAperture(parseFloat(e.target.value))}
            className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="distance" className="block text-sm font-medium text-gray-400">
            Distance to Subject (m)
          </label>
          <input
            type="number"
            id="distance"
            step="0.1"
            value={distance}
            onChange={(e) => setDistance(parseFloat(e.target.value))}
            className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-400">Calculated Values:</h2>
          <p className="mt-2">Depth of Field: {dof.near}m - {dof.far}m ({dof.total}m)</p>
          <p className="mt-2">Field of View: {fov.horizontal}° (H) x {fov.vertical}° (V)</p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-400">Visualization:</h2>
          <div className="w-full bg-gray-800 mt-2 rounded-md">
            <DofFovVisualization dof={dof} fov={fov} distance={distance} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DofFovVisualizerPage;
