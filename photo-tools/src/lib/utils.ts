export const parseShutterSpeed = (shutterSpeed: string): number => {
  if (shutterSpeed.includes('/')) {
    const [numerator, denominator] = shutterSpeed.split('/').map(Number);
    if (!isNaN(numerator) && !isNaN(denominator) && denominator !== 0) {
      return numerator / denominator;
    }
  } else {
    const value = parseFloat(shutterSpeed);
    if (!isNaN(value)) {
      return value;
    }
  }
  return NaN;
};
