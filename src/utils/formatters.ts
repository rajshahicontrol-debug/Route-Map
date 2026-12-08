import { StationClass } from '../data/stations';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBanglaDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatKm(km: number): string {
  return `${km.toFixed(2)} কিঃমিঃ`;
}

export function getStationClassMeta(stationClass: StationClass): {
  labelBn: string;
  labelShortBn: string;
  dotColor: string;
  ringColor: string;
  badgeBg: string;
  badgeText: string;
} {
  switch (stationClass) {
    case 'A':
      return {
        labelBn: 'এ শ্রেণি (Class A)',
        labelShortBn: 'এ শ্রেণি',
        dotColor: '#FACC15',
        ringColor: '#854D0E',
        badgeBg: 'bg-amber-100',
        badgeText: 'text-amber-900',
      };
    case 'B':
      return {
        labelBn: 'বি শ্রেণি (Class B)',
        labelShortBn: 'বি শ্রেণি',
        dotColor: '#2563EB',
        ringColor: '#1E3A8A',
        badgeBg: 'bg-blue-100',
        badgeText: 'text-blue-900',
      };
    case 'D':
    default:
      return {
        labelBn: 'ডি শ্রেণি / হল্ট (Class D)',
        labelShortBn: 'ডি শ্রেণি',
        dotColor: '#EF4444',
        ringColor: '#991B1B',
        badgeBg: 'bg-red-100',
        badgeText: 'text-red-900',
      };
  }
}

export function getControlPoint(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  curveOffset: number
): { cx: number; cy: number } {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  return {
    cx: mx + nx * curveOffset,
    cy: my + ny * curveOffset,
  };
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
