import React from 'react';
import { AlertTriangle, Gauge, LocateFixed, Navigation, X } from 'lucide-react';
import { LiveGpsState } from '../hooks/useLiveGpsTracker';
import { toBanglaDigits } from '../utils/formatters';

interface SpeedometerWidgetProps {
  gps: LiveGpsState;
  onStartOrCenter: () => void;
  onStop: () => void;
}

export const SpeedometerWidget: React.FC<SpeedometerWidgetProps> = ({
  gps,
  onStartOrCenter,
  onStop,
}) => {
  if (!gps.isTracking && !gps.permissionError) {
    return null;
  }

  const section = gps.activeSection;
  const maxAllowed = section?.bg?.maxKmH ?? section?.mg?.maxKmH ?? null;
  const isOverLimit = maxAllowed !== null && gps.speedKmH > maxAllowed && !gps.isOffRoute;

  return (
    <div className="absolute top-3 left-3 right-3 sm:right-auto sm:w-96 z-20 pointer-events-none">
      <div className="pointer-events-auto bg-slate-900/92 text-white backdrop-blur-md rounded-2xl shadow-xl border border-slate-700/80 p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            {/* Live Speed Readout */}
            <div
              className={`shrink-0 rounded-xl px-3 py-2 text-center border ${
                isOverLimit
                  ? 'bg-red-500/20 border-red-400 text-red-200'
                  : 'bg-blue-500/20 border-blue-400/60 text-white'
              }`}
            >
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-2xl font-bold font-numeric leading-none">
                  {toBanglaDigits(gps.speedKmH)}
                </span>
                <span className="text-[11px] text-slate-300">কিঃমিঃ/ঘঃ</span>
              </div>
              <div className="text-[10px] text-slate-300 mt-1 flex items-center justify-center gap-1">
                <Gauge className="w-3 h-3 text-blue-300" />
                <span>বর্তমান গতি</span>
              </div>
            </div>

            {/* Active Section & Speed Limit Comparison */}
            <div className="min-w-0 flex-1">
              {gps.permissionError ? (
                <div className="text-xs text-amber-300 leading-snug">{gps.permissionError}</div>
              ) : gps.isOffRoute ? (
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 text-amber-300 text-xs font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>রেলপথের বাইরে (Off railway route)</span>
                  </div>
                  <div className="text-[11px] text-slate-300 truncate">
                    নিকটতম রেলপথ থেকে {toBanglaDigits(gps.distanceFromTrackKm ?? 0)} কিঃমিঃ দূরে
                  </div>
                </div>
              ) : section ? (
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-white truncate">
                    {section.nameBn}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-slate-200">
                    {section.bg && (
                      <span className="font-numeric">
                        {section.isDualGauge ? 'বিজি সীমা: ' : 'গতিসীমা: '}
                        <strong className="text-emerald-300">
                          {toBanglaDigits(section.bg.prescribedKmH)}/{toBanglaDigits(section.bg.maxKmH)}
                        </strong>
                      </span>
                    )}
                    {section.mg && (
                      <span className="font-numeric">
                        {section.isDualGauge ? 'এমজি সীমা: ' : 'গতিসীমা: '}
                        <strong className="text-amber-300">
                          {toBanglaDigits(section.mg.prescribedKmH)}/{toBanglaDigits(section.mg.maxKmH)}
                        </strong>
                      </span>
                    )}
                  </div>
                  {gps.fromStation && gps.toStation && (
                    <div className="text-[11px] text-slate-400 truncate flex items-center gap-1">
                      <Navigation className="w-3 h-3 text-blue-400 shrink-0" />
                      <span>
                        {gps.snappedStation
                          ? `${gps.snappedStation.nameBn} স্টেশনে অবস্থান`
                          : `${gps.fromStation.nameBn} ↔ ${gps.toStation.nameBn}`}
                      </span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-xs text-slate-300">জিপিএস অবস্থান শনাক্ত করা হচ্ছে…</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onStartOrCenter}
              aria-label="অবস্থানে যান"
              className="min-h-[36px] min-w-[36px] rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-blue-300"
            >
              <LocateFixed className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onStop}
              aria-label="জিপিএস বন্ধ করুন"
              className="min-h-[36px] min-w-[36px] rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
