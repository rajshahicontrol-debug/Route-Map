import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, Flag, MapPin, MessageCircle, Navigation2, Train, X } from 'lucide-react';
import { getRoutesForStation } from '../data/network';
import { Station } from '../data/stations';
import { STATION_STOPPAGES, TrainStoppage } from '../data/stoppages';
import { getStationClassMeta, toBanglaDigits } from '../utils/formatters';
import { buildStationShareMessage, buildWhatsAppHref } from '../utils/whatsappShare';

interface StationModalProps {
  station: Station | null;
  onClose: () => void;
  onSetFrom: (station: Station) => void;
  onSetTo: (station: Station) => void;
  onFocusOnMap: (station: Station) => void;
}

export const StationModal: React.FC<StationModalProps> = ({
  station,
  onClose,
  onSetFrom,
  onSetTo,
  onFocusOnMap,
}) => {
  const [dirFilter, setDirFilter] = useState<'all' | 'আপ' | 'ডাউন'>('all');

  const stoppages = useMemo<TrainStoppage[]>(() => {
    if (!station) return [];
    const list = STATION_STOPPAGES[station.code] || [];
    if (dirFilter === 'all') return list;
    return list.filter((s) => s.direction.includes(dirFilter));
  }, [station, dirFilter]);

  const totalStopCount = station ? (STATION_STOPPAGES[station.code] || []).length : 0;
  const routes = useMemo(() => (station ? getRoutesForStation(station.code) : []), [station]);

  if (!station) return null;

  const clsMeta = getStationClassMeta(station.stationClass);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 backdrop-blur-sm p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag handle on mobile */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-slate-300" />
        </div>

        {/* Header */}
        <div className="px-5 pt-3 pb-4 border-b border-slate-100 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0 border"
                style={{
                  backgroundColor: clsMeta.dotColor,
                  borderColor: clsMeta.ringColor,
                }}
              />
              <h2 className="text-xl font-bold text-slate-900 leading-tight">{station.nameBn}</h2>
              <span className="text-xs font-numeric font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                {station.code}
              </span>
            </div>

            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
              <span>{station.nameEn}</span>
              <span className="font-numeric font-semibold text-emerald-700">
                কিঃমিঃ {toBanglaDigits(station.km.toFixed(2))}
              </span>
              <span className={`px-2 py-0.5 rounded-md font-medium ${clsMeta.badgeBg} ${clsMeta.badgeText}`}>
                {clsMeta.labelBn}
              </span>
              {station.interlocking && station.interlocking !== '-' && (
                <span className="text-slate-500 font-numeric">ইন্টারলকিং: {station.interlocking}</span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-1 rounded-2xl flex items-center justify-center text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Distance, Map & Share Actions */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => {
              onSetFrom(station);
              onClose();
            }}
            className="min-h-[44px] px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          >
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>শুরু (From)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onSetTo(station);
              onClose();
            }}
            className="min-h-[44px] px-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          >
            <Flag className="w-3.5 h-3.5 shrink-0" />
            <span>শেষ (To)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onFocusOnMap(station);
              onClose();
            }}
            className="min-h-[44px] px-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          >
            <Navigation2 className="w-3.5 h-3.5 shrink-0 text-blue-600" />
            <span>ম্যাপে দেখুন</span>
          </button>
          <a
            href={buildWhatsAppHref(
              buildStationShareMessage(station, STATION_STOPPAGES[station.code] || [])
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-transform"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Routes touching this station */}
        {routes.length > 0 && (
          <div className="px-5 py-2.5 border-b border-slate-100 flex items-center gap-2 overflow-x-auto thin-scroll text-xs">
            <span className="text-slate-500 shrink-0 font-medium">সংযুক্ত রুট:</span>
            {routes.map((r) => (
              <span
                key={r.id}
                className="shrink-0 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium"
              >
                {r.nameBn}
              </span>
            ))}
          </div>
        )}

        {/* Train Stoppage Header & Filter */}
        <div className="px-5 pt-3 pb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Train className="w-4 h-4 text-emerald-700" />
            <h3 className="text-sm font-bold text-slate-900">
              যাত্রাবিরতি ট্রেনসমূহ ({toBanglaDigits(totalStopCount)}টি)
            </h3>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {(['all', 'আপ', 'ডাউন'] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => setDirFilter(dir)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  dirFilter === dir
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {dir === 'all' ? 'সকল' : dir}
              </button>
            ))}
          </div>
        </div>

        {/* Train Stoppage List */}
        <div className="flex-1 overflow-y-auto px-5 pb-6 thin-scroll">
          {stoppages.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              এই স্টেশনে নির্ধারিত কোন যাত্রীবাহী ট্রেনের যাত্রাবিরতি নেই (নন-স্টপ অতিক্রম)।
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {stoppages.map((stop, idx) => (
                <div
                  key={`${stop.trainNo}-${stop.arr}-${stop.dep}-${idx}`}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-numeric text-xs font-bold px-2 py-0.5 rounded-md bg-slate-900 text-white">
                        {toBanglaDigits(stop.trainNo)}
                      </span>
                      <span className="text-sm font-bold text-slate-900 truncate">
                        {stop.trainName}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-1.5 py-0.5 rounded ${
                          stop.direction.includes('আপ')
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-indigo-50 text-indigo-700'
                        }`}
                      >
                        {stop.direction}
                      </span>
                      {stop.isOperational && (
                        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                          * অপারেশনাল বিরতি
                        </span>
                      )}
                    </div>
                    {(stop.origin || stop.destination) && (
                      <div className="mt-1 text-xs text-slate-500 flex items-center gap-1 truncate">
                        <span>{stop.origin || '—'}</span>
                        <ArrowRight className="w-3 h-3 shrink-0" />
                        <span>{stop.destination || '—'}</span>
                      </div>
                    )}
                  </div>

                  {/* Exact Arrival & Departure Times */}
                  <div className="shrink-0 flex items-center gap-3 text-right">
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium flex items-center justify-end gap-0.5">
                        <Clock className="w-2.5 h-2.5" />
                        <span>পৌঁছে</span>
                      </div>
                      <div className="text-sm font-bold font-numeric text-slate-800">
                        {stop.arr ? toBanglaDigits(stop.arr) : 'প্রাঃ'}
                      </div>
                    </div>
                    <div className="w-px h-7 bg-slate-200" />
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium">ছাড়ে</div>
                      <div className="text-sm font-bold font-numeric text-emerald-700">
                        {stop.dep ? toBanglaDigits(stop.dep) : 'গন্তব্য'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
