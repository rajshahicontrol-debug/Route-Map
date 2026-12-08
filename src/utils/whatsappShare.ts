import { PathResult } from '../data/network';
import { STATION_BY_CODE, Station } from '../data/stations';
import { TrainStoppage } from '../data/stoppages';
import { toBanglaDigits } from './formatters';

function getAppOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

export function buildWhatsAppHref(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function buildRouteShareMessage(
  path: PathResult,
  fromCode: string,
  toCode: string
): string {
  const fromSt = STATION_BY_CODE[fromCode];
  const toSt = STATION_BY_CODE[toCode];
  const origin = getAppOrigin();
  const shareUrl = origin ? `${origin}/?from=${encodeURIComponent(fromCode)}&to=${encodeURIComponent(toCode)}` : '';

  const lines: string[] = [
    '*Route Map — বাংলাদেশ রেলওয়ে (পশ্চিমাঞ্চল)*',
    `রুট: *${fromSt?.nameBn || fromCode}* → *${toSt?.nameBn || toCode}*`,
    `মোট দূরত্ব: *${toBanglaDigits(path.totalDistanceKm.toFixed(2))} কিঃমিঃ*`,
    `মোট স্টেশন: *${toBanglaDigits(path.stationCodes.length)}টি*`,
  ];

  if (path.bridges.length > 0) {
    lines.push(`প্রধান সেতু: ${path.bridges.map((b) => b.nameBn).join(', ')}`);
  }

  if (path.speedSections.length > 0) {
    const speedLines = path.speedSections.slice(0, 5).map((sec) => {
      const parts: string[] = [];
      if (sec.bg) {
        parts.push(`বিজি ${toBanglaDigits(sec.bg.prescribedKmH)}/${toBanglaDigits(sec.bg.maxKmH)}`);
      }
      if (sec.mg) {
        parts.push(`এমজি ${toBanglaDigits(sec.mg.prescribedKmH)}/${toBanglaDigits(sec.mg.maxKmH)}`);
      }
      return `• ${sec.nameBn}: ${parts.join(' · ')} কিঃমিঃ/ঘঃ`;
    });
    lines.push('সেকশনাল স্পীড:');
    lines.push(...speedLines);
  }

  if (shareUrl) {
    lines.push('');
    lines.push(`ম্যাপে সরাসরি দেখুন: ${shareUrl}`);
  }

  return lines.join('\n');
}

export function buildStationShareMessage(
  station: Station,
  stoppages: TrainStoppage[]
): string {
  const origin = getAppOrigin();
  const shareUrl = origin ? `${origin}/?station=${encodeURIComponent(station.code)}` : '';

  const lines: string[] = [
    '*Route Map — স্টেশন তথ্য*',
    `স্টেশন: *${station.nameBn}* (${station.code})`,
    `কিঃমিঃ চেইনেজ: ${toBanglaDigits(station.km.toFixed(2))} কিঃমিঃ`,
    `যাত্রাবিরতি ট্রেন: ${toBanglaDigits(stoppages.length)}টি`,
  ];

  if (stoppages.length > 0) {
    lines.push('প্রধান ট্রেন সময়সূচী:');
    for (const s of stoppages.slice(0, 6)) {
      const arr = s.arr ? toBanglaDigits(s.arr) : 'প্রাঃ';
      const dep = s.dep ? toBanglaDigits(s.dep) : 'গন্তব্য';
      lines.push(`• ${toBanglaDigits(s.trainNo)} ${s.trainName} (${arr} - ${dep})`);
    }
  }

  if (shareUrl) {
    lines.push('');
    lines.push(`সরাসরি দেখুন: ${shareUrl}`);
  }

  return lines.join('\n');
}

export function buildAppShareMessage(): string {
  const origin = getAppOrigin();
  const lines = [
    '*Route Map — বাংলাদেশ রেলওয়ে পশ্চিমাঞ্চল*',
    'স্টেশন থেকে স্টেশনের দূরত্ব, রুট ম্যাপ, বিজি/এমজি সেকশনাল স্পীড, ট্রেন সময়সূচী ও লাইভ জিপিএস স্পীডোমিটার।',
  ];
  if (origin) {
    lines.push(origin);
  }
  return lines.join('\n');
}
