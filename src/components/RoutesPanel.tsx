import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Gauge, MapPin, Search } from 'lucide-react';
import { GaugeType, ROUTES, RailwayRoute, SPEED_SECTION_BY_ID } from '../data/network';
import { STATION_BY_CODE, Station } from '../data/stations';
import { getStationClassMeta, toBanglaDigits } from '../utils/formatters';

interface RoutesPanelProps {
  selectedRouteId: string | null;
  onSelectRoute: (route: RailwayRoute | null) => void;
  onSelectStation: (station: Station) => void;
}

export const RoutesPanel: React.FC<RoutesPanelProps> = ({
  selectedRouteId,
  onSelectRoute,
  onSelectStation,
}) => {
  const [query, setQuery] = useState('');
  const [gaugeFilter, setGaugeFilter] = useState<'ALL' | GaugeType>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(selectedRouteId);

  const filteredRoutes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROUTES.filter((r) => {
      if (gaugeFilter !== 'ALL' && r.gauge !== gaugeFilter) return false;
      if (!q) return true;
      if (r.nameBn.toLowerCase().includes(q) || r.nameEn.toLowerCase().includes(q)) return true;
      return r.stationCodes.some((code) => {
        const st = STATION_BY_CODE[code];
        return (
          st &&
          (st.nameBn.toLowerCase().includes(q) ||
            st.nameEn.toLowerCase().includes(q) ||
            st.code.toLowerCase().includes(q))
        );
      });
    });
  }, [query, gaugeFilter]);

  const gaugeLabel = (g: GaugeType) => {
    if (g === 'BG') return 'ব্রডগেজ (BG)';
    if (g === 'MG') return 'মিটারগেজ (MG)';
    return 'ডুয়েল গেজ (BG+MG)';
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Search & Gauge Filter */}
      <div className="p-4 border-b border-slate-100 space-y-3 bg-slate-50/60">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="রুট বা স্টেশনের নাম লিখুন…"
            className="w-full min-h-[44px] pl-10 pr-4 rounded-2xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto thin-scroll">
          {([
            { id: 'ALL', label: `সকল (${toBanglaDigits(ROUTES.length)})` },
            { id: 'BG', label: 'ব্রডগেজ' },
            { id: 'MG', label: 'মিটারগেজ' },
            { id: 'DG', label: 'ডুয়েল গেজ' },
          ] as const).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setGaugeFilter(item.id)}
              className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
                gaugeFilter === item.id
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Routes List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 thin-scroll pb-20 lg:pb-6">
        {filteredRoutes.map((route) => {
          const isExpanded = expandedId === route.id;
          const isSelected = selectedRouteId === route.id;
          const speedSpecs = route.speedSectionIds
            .map((id) => SPEED_SECTION_BY_ID[id])
            .filter(Boolean);

          return (
            <div key={route.id} className={isSelected ? 'bg-emerald-50/40' : ''}>
              <button
                type="button"
                onClick={() => {
                  const nextExpand = isExpanded ? null : route.id;
                  setExpandedId(nextExpand);
                  onSelectRoute(isSelected && isExpanded ? null : route);
                }}
                className="w-full text-left px-4 py-3.5 flex items-start justify-between gap-3 hover:bg-slate-50 active:bg-slate-100 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: route.color }}
                    />
                    <span className="text-xs font-numeric font-bold text-slate-400">
                      #{toBanglaDigits(route.number)}
                    </span>
                    <span className="text-sm font-bold text-slate-900 leading-snug">
                      {route.nameBn}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                    <span className="font-numeric font-semibold text-emerald-700">
                      {toBanglaDigits(route.totalDistanceKm.toFixed(2))} কিঃমিঃ
                    </span>
                    <span className="font-numeric">
                      {toBanglaDigits(route.stationCodes.length)}টি স্টেশন
                    </span>
                    <span className="text-slate-500">{gaugeLabel(route.gauge)}</span>
                    {route.hasDoubleLine && (
                      <span className="text-indigo-700 font-semibold">ডাবল লাইন</span>
                    )}
                  </div>

                  {/* Sectional Speed Preview (BG & MG separated) */}
                  <div className="mt-2 space-y-1">
                    {speedSpecs.map((sec) => (
                      <div
                        key={sec.id}
                        className="text-[11px] bg-slate-100/90 rounded-xl px-2.5 py-1.5 text-slate-700 flex flex-wrap items-center gap-x-2 gap-y-0.5"
                      >
                        <Gauge className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span className="font-semibold text-slate-800">{sec.nameBn}:</span>
                        {sec.isDualGauge ? (
                          <>
                            {sec.bg && (
                              <span className="font-numeric text-emerald-800 font-semibold">
                                বিজি {toBanglaDigits(sec.bg.prescribedKmH)}/{toBanglaDigits(sec.bg.maxKmH)} কিঃমিঃ
                              </span>
                            )}
                            {sec.mg && (
                              <span className="font-numeric text-amber-800 font-semibold">
                                · এমজি {toBanglaDigits(sec.mg.prescribedKmH)}/{toBanglaDigits(sec.mg.maxKmH)} কিঃমিঃ
                              </span>
                            )}
                          </>
                        ) : (
                          <>
                            {sec.bg && (
                              <span className="font-numeric text-emerald-800 font-semibold">
                                বিজি নির্ধারিত {toBanglaDigits(sec.bg.prescribedKmH)} / সর্বোচ্চ{' '}
                                {toBanglaDigits(sec.bg.maxKmH)} কিঃমিঃ
                              </span>
                            )}
                            {sec.mg && (
                              <span className="font-numeric text-amber-800 font-semibold">
                                এমজি নির্ধারিত {toBanglaDigits(sec.mg.prescribedKmH)} / সর্বোচ্চ{' '}
                                {toBanglaDigits(sec.mg.maxKmH)} কিঃমিঃ
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-1 text-slate-400 shrink-0">
                  {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                </div>
              </button>

              {/* Expanded Station List for this Route */}
              {isExpanded && (
                <div className="bg-slate-50/80 px-4 py-2 border-t border-slate-100">
                  {route.noteBn && (
                    <div className="mb-2 text-[11px] text-slate-600 bg-white border border-slate-200 rounded-xl px-3 py-2">
                      {route.noteBn}
                    </div>
                  )}
                  <div className="space-y-1">
                    {route.stationCodes.map((code, idx) => {
                      const st = STATION_BY_CODE[code];
                      if (!st) return null;
                      const cls = getStationClassMeta(st.stationClass);
                      return (
                        <button
                          key={`${route.id}-${code}-${idx}`}
                          type="button"
                          onClick={() => onSelectStation(st)}
                          className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-white hover:bg-emerald-50/70 border border-slate-200/70 flex items-center justify-between gap-2 text-left transition-colors"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-[11px] font-numeric text-slate-400 w-5 text-right shrink-0">
                              {toBanglaDigits(idx + 1)}.
                            </span>
                            <span
                              className="w-3 h-3 rounded-full shrink-0 border"
                              style={{ backgroundColor: cls.dotColor, borderColor: cls.ringColor }}
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 truncate">
                                {st.nameBn}{' '}
                                <span className="text-[10px] font-numeric font-medium text-slate-400">
                                  ({st.code})
                                </span>
                              </div>
                              <div className="text-[10px] text-slate-500">{cls.labelShortBn}</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0 text-xs font-numeric font-semibold text-slate-700">
                            <span>{toBanglaDigits(st.km.toFixed(2))} কিঃমিঃ</span>
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
