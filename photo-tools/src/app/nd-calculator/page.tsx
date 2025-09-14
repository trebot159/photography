"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { parseShutterSpeed } from '@/lib/utils';

const NDCalculatorPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [baseShutterSpeed, setBaseShutterSpeed] = useState(searchParams.get('ss') || '1/125');
  const [ndFilter, setNdFilter] = useState(searchParams.get('nd') || '10');

  useEffect(() => {
    const params = new URLSearchParams();
    params.set('ss', baseShutterSpeed);
    params.set('nd', ndFilter);
    router.replace(`?${params.toString()}`);
  }, [baseShutterSpeed, ndFilter, router]);

  const calculatedShutterSpeed = useMemo(() => {
    const shutterSpeed = parseShutterSpeed(baseShutterSpeed);
    const ndStops = parseInt(ndFilter, 10);

    if (isNaN(shutterSpeed) || isNaN(ndStops)) {
      return '--';
    }

    const newShutterSpeed = shutterSpeed * Math.pow(2, ndStops);

    if (newShutterSpeed < 1) {
      return `1/${Math.round(1 / newShutterSpeed)}s`;
    }

    return `${Math.round(newShutterSpeed * 100) / 100}s`;
  }, [baseShutterSpeed, ndFilter]);

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">ND Calculator</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="base-shutter-speed" className="block text-sm font-medium text-gray-400">
            Base Shutter Speed (e.g., 1/125, 30)
          </label>
          <input
            type="text"
            id="base-shutter-speed"
            value={baseShutterSpeed}
            onChange={(e) => setBaseShutterSpeed(e.target.value)}
            className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label htmlFor="nd-filter" className="block text-sm font-medium text-gray-400">
            ND Filter (stops)
          </label>
          <input
            type="text"
            id="nd-filter"
            value={ndFilter}
            onChange={(e) => setNdFilter(e.target.value)}
            className="mt-1 block w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
      </div>
      <div className="mt-8 text-center">
        <h2 className="text-xl font-semibold text-gray-400">Calculated Shutter Speed:</h2>
        <p className="text-4xl font-bold mt-2" id="calculated-shutter-speed">
          {calculatedShutterSpeed}
        </p>
      </div>
    </div>
  );
};

export default NDCalculatorPage;
