import React, { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Crosshair,
  Gauge,
  MapPin,
  MessageCircle,
  Navigation,
  Route,
  Search,
  Trash2,
} from 'lucide-react';
import { PathResult } from '../data/network';
import { STATION_BY_CODE, STATIONS, Station } from '../data/stations';
import { getStationClassMeta, toBanglaDigits } from '../utils/formatters';
import { buildRouteShareMessage, buildWhatsAppHref } from '../utils/whatsappShare';

interface DistancePanelProps {
  fromCode: string | null;
  toCode: string | null;
  activePath: PathResult | null;
  onSetFrom: (code: string | null) => void;
  onSetTo: (code: string | null) => void;
  onSwap: () => void;
  onStartPickMode: (mode: 'from' | 'to') => void;
  onFocusPathOnMap: () => void;
  onSelectStation: (station: Station) => void;
}

export const DistancePanel: React.FC<DistancePanelProps> = ({
  fromCode,
  toCode,
  activePath,
  onSetFrom,
  onSetTo,
  onSwap,
  onStartPickMode,
  onFocusPathOnMap,
  onSelectStation,
}) => {
  const [searchingFor, setSearchingFor] = useState<'from' | 'to' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const fromStation = fromCode ? STATION_BY_CODE[fromCode] : null;
  const toStation = toCode ? STATION_BY_CODE[toCode] : null;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? STATIONS.filter(
          (s) =>
            s.nameBn.toLowerCase().includes(q) ||
            s.nameEn.toLowerCase().includes(q) ||
            s.code.toLowerCase().includes(q)
        )
      : STATIONS;
    return list.slice(0, 40);
  }, [searchQuery]);

  const cumulativeList = useMemo(() => {
    if (!activePath) return [];
    let acc = 0;
    return activePath.stationCodes.map((code, idx) => {
      if (idx > 0) {
        acc += activePath.edges[idx - 1]?.distanceKm || 0;
      }
      return {
        station: STATION_BY_CODE[code],
        cumKm: +acc.toFixed(2),
      };
    });
  }, [activePath]);

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-slate-100 space-y-3 bg-slate-50/70">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">দুই স্টেশনের দূরত্ব ও রুট নির্ণয়</h2>
          {(fromCode || toCode) && (
            <button
              type="button"
              onClick={() => {
                onSetFrom(null);
                onSetTo(null);
              }}
              className="text-xs font-semibold text-red-600 hover:underline flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>মুছুন</span>
            </button>
          )}
        </div>

        {/* Station Selectors */}
        <div className="space-y-2 relative">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSearchingFor(searchingFor === 'from' ? null : 'from');
                setSearchQuery('');
              }}
              className="flex-1 min-h-[46px] px-3.5 rounded-2xl bg-white border border-slate-200 text-left flex items-center justify-between gap-2 hover:border-emerald-500"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 font-medium">শুরুর স্টেশন</div>
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {fromStation ? `${fromStation.nameBn} (${fromStation.code})` : 'স্টেশন নির্বাচন করুন…'}
                  </div>
                </div>
              </div>
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onStartPickMode('from')}
              title="ম্যাপ থেকে বাছাই করুন"
              className="min-h-[46px] min-w-[46px] rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center hover:bg-emerald-100"
            >
              <Crosshair className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSearchingFor(searchingFor === 'to' ? null : 'to');
                setSearchQuery('');
              }}
              className="flex-1 min-h-[46px] px-3.5 rounded-2xl bg-white border border-slate-200 text-left flex items-center justify-between gap-2 hover:border-amber-500"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400 font-medium">শেষ স্টেশন (গন্তব্য)</div>
                  <div className="text-sm font-bold text-slate-900 truncate">
                    {toStation ? `${toStation.nameBn} (${toStation.code})` : 'স্টেশন নির্বাচন করুন…'}
                  </div>
                </div>
              </div>
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onStartPickMode('to')}
              title="ম্যাপ থেকে বাছাই করুন"
              className="min-h-[46px] min-w-[46px] rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center hover:bg-amber-100"
            >
              <Crosshair className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onSwap}
              title="স্টেশন অদলবদল করুন"
              className="min-h-[46px] min-w-[46px] rounded-2xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-slate-100"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Inline Search Picker when selecting a station */}
      {searchingFor ? (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-3 border-b border-slate-100 flex items-center gap-2 bg-white">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                searchingFor === 'from'
                  ? 'শুরুর স্টেশন খুঁজুন (বাংলা / English / Code)…'
                  : 'শেষ স্টেশন খুঁজুন (বাংলা / English / Code)…'
              }
              className="flex-1 text-sm outline-none bg-transparent text-slate-900"
            />
            <button
              type="button"
              onClick={() => setSearchingFor(null)}
              className="text-xs font-semibold text-slate-500 px-2 py-1"
            >
              বাতিল
            </button>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 thin-scroll pb-20 lg:pb-6">
            {searchResults.map((st) => {
              const cls = getStationClassMeta(st.stationClass);
              return (
                <button
                  key={st.code}
                  type="button"
                  onClick={() => {
                    if (searchingFor === 'from') onSetFrom(st.code);
                    else onSetTo(st.code);
                    setSearchingFor(null);
                  }}
                  className="w-full min-h-[48px] px-4 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-50 text-left"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full shrink-0 border"
                      style={{ backgroundColor: cls.dotColor, borderColor: cls.ringColor }}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-slate-900 truncate">
                        {st.nameBn}{' '}
                        <span className="text-xs font-numeric text-slate-400">({st.code})</span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">{st.nameEn}</div>
                    </div>
                  </div>
                  <span className="text-xs font-numeric font-semibold text-slate-600 shrink-0">
                    {toBanglaDigits(st.km.toFixed(2))} কিঃমিঃ
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : activePath ? (
        <div className="flex-1 overflow-y-auto p-4 space-y-4 thin-scroll pb-20 lg:pb-6">
          {/* Distance Summary Card */}
          <div className="rounded-2xl bg-slate-900 text-white p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] text-slate-400">মোট রেলপথ দূরত্ব</div>
                <div className="text-3xl font-bold font-numeric text-emerald-400">
                  {toBanglaDigits(activePath.totalDistanceKm.toFixed(2))}{' '}
                  <span className="text-sm font-medium text-slate-300">কিঃমিঃ</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-slate-400">মোট স্টেশন</div>
                <div className="text-2xl font-bold font-numeric">
                  {toBanglaDigits(activePath.stationCodes.length)}টি
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onFocusPathOnMap}
                className="w-full min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Navigation className="w-4 h-4" />
                <span>ম্যাপে রুটটি দেখুন</span>
              </button>

              {fromCode && toCode && (
                <a
                  href={buildWhatsAppHref(buildRouteShareMessage(activePath, fromCode, toCode))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-slate-950 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp শেয়ার</span>
                </a>
              )}
            </div>
          </div>

          {/* Bridges crossed */}
          {activePath.bridges.length > 0 && (
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 space-y-1.5">
              <div className="text-xs font-bold text-sky-900">পথে অতিক্রান্ত প্রধান রেল সেতু</div>
              <div className="flex flex-wrap gap-1.5">
                {activePath.bridges.map((b) => (
                  <span
                    key={b.id}
                    className="px-2.5 py-1 rounded-lg bg-white border border-sky-200 text-xs font-semibold text-sky-800"
                  >
                    {b.nameBn} ({b.riverBn})
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Sectional Speeds along journey */}
          {activePath.speedSections.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 text-emerald-700" />
                <span>এই পথের সেকশনাল স্পীড (বিজি / এমজি)</span>
              </div>
              <div className="space-y-1.5">
                {activePath.speedSections.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs space-y-1"
                  >
                    <div className="font-bold text-slate-900">{sec.nameBn}</div>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] font-numeric">
                      {sec.bg && (
                        <span className="text-emerald-800 font-semibold">
                          বিজি: নির্ধারিত {toBanglaDigits(sec.bg.prescribedKmH)} / সর্বোচ্চ{' '}
                          {toBanglaDigits(sec.bg.maxKmH)} কিঃমিঃ/ঘঃ
                        </span>
                      )}
                      {sec.mg && (
                        <span className="text-amber-800 font-semibold">
                          এমজি: নির্ধারিত {toBanglaDigits(sec.mg.prescribedKmH)} / সর্বোচ্চ{' '}
                          {toBanglaDigits(sec.mg.maxKmH)} কিঃমিঃ/ঘঃ
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Station-by-Station Breakdown */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Route className="w-4 h-4 text-emerald-700" />
              <span>যাত্রাপথের স্টেশন তালিকা</span>
            </div>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              {cumulativeList.map(({ station, cumKm }, idx) => {
                if (!station) return null;
                const cls = getStationClassMeta(station.stationClass);
                return (
                  <button
                    key={`${station.code}-${idx}`}
                    type="button"
                    onClick={() => onSelectStation(station)}
                    className="w-full min-h-[46px] px-3.5 py-2 bg-white hover:bg-slate-50 flex items-center justify-between gap-2 text-left"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[11px] font-numeric text-slate-400 w-5 shrink-0">
                        {toBanglaDigits(idx + 1)}.
                      </span>
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border"
                        style={{ backgroundColor: cls.dotColor, borderColor: cls.ringColor }}
                      />
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {station.nameBn}
                      </span>
                    </div>
                    <span className="text-xs font-numeric font-semibold text-emerald-700 shrink-0">
                      {toBanglaDigits(cumKm.toFixed(2))} কিঃমিঃ
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-slate-500 space-y-2">
          <MapPin className="w-10 h-10 text-slate-300" />
          <div className="text-sm font-semibold text-slate-700">
            যেকোনো দুটি স্টেশন নির্বাচন করুন
          </div>
          <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
            ম্যাপের ১ম স্টেশনে ট্যাপ করলে শুরু এবং ২য় স্টেশনে ট্যাপ করলে শেষ স্টেশন স্বয়ংক্রিয়ভাবে সিঙ্ক হবে। অথবা উপর থেকে সরাসরি বাছাই করুন।
          </p>
        </div>
      )}
    </div>
  );
};
