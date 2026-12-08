import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  Map as MapIcon,
  MessageCircle,
  Route as RouteIcon,
  Ruler,
  Search,
  Train,
  User,
  X,
} from 'lucide-react';
import { AdminProfileContent, AdminProfileModal } from './components/AdminProfileModal';
import { DistancePanel } from './components/DistancePanel';
import { OfflineIndicator } from './components/PWAInstallButton';
import { RouteMapCanvas, RouteMapHandle } from './components/RouteMapCanvas';
import { RoutesPanel } from './components/RoutesPanel';
import { SpeedometerWidget } from './components/SpeedometerWidget';
import { StationModal } from './components/StationModal';
import { RailwayRoute, findShortestPath } from './data/network';
import { STATION_BY_CODE, STATIONS, Station } from './data/stations';
import { useLiveGpsTracker } from './hooks/useLiveGpsTracker';
import { getStationClassMeta, toBanglaDigits } from './utils/formatters';
import { buildRouteShareMessage, buildWhatsAppHref } from './utils/whatsappShare';

type MobileTab = 'map' | 'routes' | 'distance' | 'profile';
type DesktopTab = 'routes' | 'distance';

const ADMIN_PHOTO_STORAGE_KEY = 'route_map_admin_photo_awal_arif_v1';

export default function App() {
  const mapRef = useRef<RouteMapHandle | null>(null);
  const { gps, startTracking, stopTracking } = useLiveGpsTracker();

  const [mobileTab, setMobileTab] = useState<MobileTab>('map');
  const [desktopTab, setDesktopTab] = useState<DesktopTab>('distance');
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [fromCode, setFromCode] = useState<string | null>(null);
  const [toCode, setToCode] = useState<string | null>(null);
  const [highlightedRoute, setHighlightedRoute] = useState<RailwayRoute | null>(null);
  const [pickMode, setPickMode] = useState<'from' | 'to' | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [adminPhoto, setAdminPhoto] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ADMIN_PHOTO_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const handleUpdateAdminPhoto = (dataUrl: string | null) => {
    setAdminPhoto(dataUrl);
    try {
      if (dataUrl) {
        localStorage.setItem(ADMIN_PHOTO_STORAGE_KEY, dataUrl);
      } else {
        localStorage.removeItem(ADMIN_PHOTO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors cleanly
    }
  };

  const activePath = useMemo(() => {
    if (!fromCode || !toCode) return null;
    return findShortestPath(fromCode, toCode);
  }, [fromCode, toCode]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return STATIONS.slice(0, 25);
    return STATIONS.filter(
      (s) =>
        s.nameBn.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q)
    ).slice(0, 35);
  }, [searchQuery]);

  // Restore deep-linked route (?from=...&to=...) or station (?station=...) on launch
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const fromParam = params.get('from');
    const toParam = params.get('to');
    const stationParam = params.get('station');

    if (fromParam && toParam && STATION_BY_CODE[fromParam] && STATION_BY_CODE[toParam]) {
      setFromCode(fromParam);
      setToCode(toParam);
      setDesktopTab('distance');
      const path = findShortestPath(fromParam, toParam);
      if (path) {
        setTimeout(() => {
          mapRef.current?.focusStations(path.stationCodes);
        }, 120);
      }
      return;
    }

    if (stationParam && STATION_BY_CODE[stationParam]) {
      const st = STATION_BY_CODE[stationParam];
      setSelectedStation(st);
      setFromCode(st.code);
      setTimeout(() => {
        mapRef.current?.focusPoint(st.x, st.y, 1.35);
      }, 120);
    }
  }, []);

  // Center map smoothly when GPS gets its first valid fix after clicking "My Location"
  const pendingCenterGpsRef = useRef(false);
  useEffect(() => {
    if (pendingCenterGpsRef.current && gps.svgX !== null && gps.svgY !== null) {
      mapRef.current?.focusPoint(gps.svgX, gps.svgY, 1.35);
      pendingCenterGpsRef.current = false;
    }
  }, [gps.svgX, gps.svgY]);

  const handleLocateMe = () => {
    setMobileTab('map');
    if (!gps.isTracking) {
      pendingCenterGpsRef.current = true;
      startTracking();
    } else if (gps.svgX !== null && gps.svgY !== null) {
      mapRef.current?.focusPoint(gps.svgX, gps.svgY, 1.35);
    }
  };

  const handleStationSelectOnMap = (station: Station) => {
    if (pickMode === 'from') {
      setFromCode(station.code);
      setPickMode(null);
      setHighlightedRoute(null);
      return;
    }
    if (pickMode === 'to') {
      setToCode(station.code);
      setPickMode(null);
      setHighlightedRoute(null);
      return;
    }

    // Automatic 2-tap sync: 1st tap -> Start Station, 2nd tap -> Last Station
    if (!fromCode || (fromCode && toCode)) {
      setFromCode(station.code);
      setToCode(null);
      setHighlightedRoute(null);
      setDesktopTab('distance');
      return;
    }

    if (station.code === fromCode) {
      // Tapping the selected Start station a 2nd time opens its train stoppage details
      setSelectedStation(station);
      return;
    }

    setToCode(station.code);
    setHighlightedRoute(null);
    setDesktopTab('distance');
  };

  const handleSelectRoute = (route: RailwayRoute | null) => {
    setHighlightedRoute(route);
    if (route) {
      setFromCode(null);
      setToCode(null);
      setMobileTab('map');
      setTimeout(() => {
        mapRef.current?.focusStations(route.stationCodes);
      }, 60);
    }
  };

  const handleFocusPath = () => {
    if (!activePath) return;
    setMobileTab('map');
    setTimeout(() => {
      mapRef.current?.focusStations(activePath.stationCodes);
    }, 60);
  };

  const handleSwapFromTo = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  return (
    <div className="h-dvh w-screen overflow-hidden flex flex-col bg-white text-slate-900">
      {/* Compact Sticky Top App Bar (52px) */}
      <header className="h-[54px] shrink-0 bg-slate-900 text-white px-3 sm:px-4 flex items-center justify-between gap-2 z-30 border-b border-slate-800 pt-safe">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 shadow-sm">
            <Train className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base font-bold leading-tight tracking-tight truncate">Route Map</h1>
            <p className="text-[11px] text-slate-400 leading-tight truncate">
              বাংলাদেশ রেলওয়ে · পশ্চিমাঞ্চল
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Quick Station Search Trigger */}
          <button
            type="button"
            onClick={() => {
              setSearchOpen(true);
              setSearchQuery('');
            }}
            aria-label="স্টেশন খুঁজুন"
            className="min-h-[40px] px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors"
          >
            <Search className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="hidden sm:inline">স্টেশন খুঁজুন</span>
          </button>

          {/* Admin Profile Trigger (Awal Arif) */}
          <button
            type="button"
            onClick={() => setAdminModalOpen(true)}
            className="min-h-[40px] pl-1.5 pr-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center gap-2 transition-colors"
            title="Awal Arif — অ্যাডমিন প্রোফাইল"
          >
            <div className="w-7 h-7 rounded-full overflow-hidden bg-emerald-500/20 border border-emerald-400/70 flex items-center justify-center shrink-0">
              {adminPhoto ? (
                <img src={adminPhoto} alt="Awal Arif" className="w-full h-full object-cover" />
              ) : (
                <User className="w-4 h-4 text-emerald-300" />
              )}
            </div>
            <span className="text-xs font-semibold text-white hidden sm:inline">Awal Arif</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 flex relative overflow-hidden">
        {/* Desktop Left Sidebar (visible on lg+) */}
        <aside className="hidden lg:flex w-[400px] xl:w-[430px] shrink-0 flex-col border-r border-slate-200 bg-white z-20">
          <div className="p-2.5 border-b border-slate-200 grid grid-cols-2 gap-2 bg-slate-50">
            <button
              type="button"
              onClick={() => setDesktopTab('distance')}
              className={`min-h-[42px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                desktopTab === 'distance'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Ruler className="w-4 h-4" />
              <span>দূরত্ব ও পথ</span>
            </button>
            <button
              type="button"
              onClick={() => setDesktopTab('routes')}
              className={`min-h-[42px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                desktopTab === 'routes'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              <RouteIcon className="w-4 h-4" />
              <span>রুট ও গতি ({toBanglaDigits(27)})</span>
            </button>
          </div>

          <div className="flex-1 min-h-0 overflow-hidden">
            {desktopTab === 'distance' ? (
              <DistancePanel
                fromCode={fromCode}
                toCode={toCode}
                activePath={activePath}
                onSetFrom={(c) => {
                  setFromCode(c);
                  setHighlightedRoute(null);
                }}
                onSetTo={(c) => {
                  setToCode(c);
                  setHighlightedRoute(null);
                }}
                onSwap={handleSwapFromTo}
                onStartPickMode={(mode) => setPickMode(mode)}
                onFocusPathOnMap={handleFocusPath}
                onSelectStation={(st) => {
                  setSelectedStation(st);
                  mapRef.current?.focusPoint(st.x, st.y, 1.35);
                }}
              />
            ) : (
              <RoutesPanel
                selectedRouteId={highlightedRoute?.id ?? null}
                onSelectRoute={handleSelectRoute}
                onSelectStation={(st) => {
                  setSelectedStation(st);
                  mapRef.current?.focusPoint(st.x, st.y, 1.35);
                }}
              />
            )}
          </div>
        </aside>

        {/* Map Canvas Container (always mounted on desktop, shown when mobileTab === 'map' on mobile) */}
        <main
          className={`flex-1 relative min-w-0 h-full ${
            mobileTab === 'map' ? 'block' : 'hidden lg:block'
          }`}
        >
          <RouteMapCanvas
            ref={mapRef}
            selectedStationCode={selectedStation?.code ?? null}
            fromCode={fromCode}
            toCode={toCode}
            activePath={activePath}
            highlightedRoute={highlightedRoute}
            gps={gps}
            pickMode={pickMode}
            onStationSelect={handleStationSelectOnMap}
            onLocateMe={handleLocateMe}
          />

          {/* Floating Live Speedometer & Section Speed Limit */}
          <SpeedometerWidget
            gps={gps}
            onStartOrCenter={handleLocateMe}
            onStop={stopTracking}
          />

          {/* Compact Active Start / Route / Distance Floating Banner on Map */}
          {(fromCode || activePath || highlightedRoute) && (
            <div
              className={`absolute ${
                gps.isTracking || gps.permissionError ? 'top-[106px]' : 'top-3'
              } left-3 right-3 sm:right-auto sm:max-w-lg z-10 pointer-events-none`}
            >
              <div className="pointer-events-auto bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-lg px-3.5 py-2.5 flex items-center justify-between gap-2">
                {activePath && fromCode && toCode ? (
                  <div
                    className="min-w-0 flex-1 cursor-pointer"
                    onClick={() => {
                      setMobileTab('distance');
                      setDesktopTab('distance');
                    }}
                  >
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1 truncate">
                      <span>{STATION_BY_CODE[activePath.stationCodes[0]]?.nameBn}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>
                        {STATION_BY_CODE[activePath.stationCodes[activePath.stationCodes.length - 1]]?.nameBn}
                      </span>
                    </div>
                    <div className="text-[11px] font-numeric text-emerald-700 font-semibold mt-0.5">
                      দূরত্ব {toBanglaDigits(activePath.totalDistanceKm.toFixed(2))} কিঃমিঃ ·{' '}
                      {toBanglaDigits(activePath.stationCodes.length)}টি স্টেশন
                    </div>
                  </div>
                ) : fromCode ? (
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5 truncate">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
                      <span>শুরু: {STATION_BY_CODE[fromCode]?.nameBn}</span>
                    </div>
                    <div className="text-[11px] text-amber-700 font-medium mt-0.5 truncate">
                      শেষ স্টেশন সিঙ্ক করতে ম্যাপে ২য় স্টেশনে ট্যাপ করুন
                    </div>
                  </div>
                ) : highlightedRoute ? (
                  <div
                    className="min-w-0 flex-1 cursor-pointer"
                    onClick={() => {
                      setMobileTab('routes');
                      setDesktopTab('routes');
                    }}
                  >
                    <div className="text-xs font-bold text-slate-900 truncate">
                      {highlightedRoute.nameBn}
                    </div>
                    <div className="text-[11px] font-numeric text-slate-600 mt-0.5">
                      {toBanglaDigits(highlightedRoute.totalDistanceKm.toFixed(2))} কিঃমিঃ ·{' '}
                      {toBanglaDigits(highlightedRoute.stationCodes.length)}টি স্টেশন
                    </div>
                  </div>
                ) : null}

                <div className="flex items-center gap-1 shrink-0">
                  {fromCode && (
                    <button
                      type="button"
                      onClick={() => {
                        const targetCode = toCode || fromCode;
                        const st = targetCode ? STATION_BY_CODE[targetCode] : null;
                        if (st) setSelectedStation(st);
                      }}
                      title="ট্রেন সময়সূচী দেখুন"
                      className="min-h-[36px] px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold flex items-center gap-1"
                    >
                      <Clock className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      <span className="hidden sm:inline">সময়সূচী</span>
                    </button>
                  )}

                  {activePath && fromCode && toCode && (
                    <a
                      href={buildWhatsAppHref(buildRouteShareMessage(activePath, fromCode, toCode))}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="WhatsApp-এ রুট শেয়ার করুন"
                      className="min-h-[36px] px-2.5 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-slate-950 text-[11px] font-bold flex items-center gap-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span className="hidden sm:inline">শেয়ার</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setFromCode(null);
                      setToCode(null);
                      setHighlightedRoute(null);
                    }}
                    aria-label="হাইলাইট সরান"
                    className="min-h-[36px] min-w-[36px] rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500 shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Mobile Tab Views (Routes / Distance / Profile) */}
        {mobileTab === 'routes' && (
          <div className="lg:hidden flex-1 min-w-0 h-full overflow-hidden">
            <RoutesPanel
              selectedRouteId={highlightedRoute?.id ?? null}
              onSelectRoute={handleSelectRoute}
              onSelectStation={(st) => {
                setSelectedStation(st);
              }}
            />
          </div>
        )}

        {mobileTab === 'distance' && (
          <div className="lg:hidden flex-1 min-w-0 h-full overflow-hidden">
            <DistancePanel
              fromCode={fromCode}
              toCode={toCode}
              activePath={activePath}
              onSetFrom={(c) => {
                setFromCode(c);
                setHighlightedRoute(null);
              }}
              onSetTo={(c) => {
                setToCode(c);
                setHighlightedRoute(null);
              }}
              onSwap={handleSwapFromTo}
              onStartPickMode={(mode) => {
                setPickMode(mode);
                setMobileTab('map');
              }}
              onFocusPathOnMap={handleFocusPath}
              onSelectStation={(st) => setSelectedStation(st)}
            />
          </div>
        )}

        {mobileTab === 'profile' && (
          <div className="lg:hidden flex-1 min-w-0 h-full overflow-y-auto bg-white pb-20 thin-scroll">
            <AdminProfileContent
              photoUrl={adminPhoto}
              onUpdatePhoto={handleUpdateAdminPhoto}
            />
          </div>
        )}
      </div>

      {/* Mobile Bottom Tab Navigation (h-16 / thumb zone) */}
      <nav className="lg:hidden shrink-0 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4 items-center pb-safe z-30">
        {[
          { id: 'map' as const, label: 'ম্যাপ', icon: MapIcon },
          { id: 'routes' as const, label: 'রুট সমূহ', icon: Compass },
          { id: 'distance' as const, label: 'দূরত্ব', icon: Ruler },
          { id: 'profile' as const, label: 'Awal Arif', icon: User },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              className={`min-h-[54px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
                active ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              {tab.id === 'profile' && adminPhoto ? (
                <img
                  src={adminPhoto}
                  alt="Awal Arif"
                  className={`w-6 h-6 rounded-full object-cover border-2 ${
                    active ? 'border-emerald-600' : 'border-slate-300'
                  }`}
                />
              ) : (
                <Icon className="w-5 h-5" />
              )}
              <span className="text-[11px] font-semibold tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Station Search Overlay Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[82vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3.5 border-b border-slate-100 flex items-center gap-2">
              <Search className="w-4 h-4 text-emerald-600 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="স্টেশনের নাম বা কোড লিখুন (যেমন: ঈশ্বরদী, PEY, খুলনা)…"
                className="flex-1 text-sm outline-none text-slate-900 bg-transparent"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="min-h-[40px] min-w-[40px] rounded-xl hover:bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 thin-scroll">
              {searchResults.map((st) => {
                const cls = getStationClassMeta(st.stationClass);
                return (
                  <button
                    key={st.code}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setMobileTab('map');
                      setSelectedStation(st);
                      setTimeout(() => {
                        mapRef.current?.focusPoint(st.x, st.y, 1.35);
                      }, 50);
                    }}
                    className="w-full min-h-[52px] px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border"
                        style={{ backgroundColor: cls.dotColor, borderColor: cls.ringColor }}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">
                          {st.nameBn}{' '}
                          <span className="text-xs font-numeric text-slate-400">({st.code})</span>
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {st.nameEn} · {cls.labelShortBn}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-numeric font-semibold text-emerald-700 shrink-0">
                      {toBanglaDigits(st.km.toFixed(2))} কিঃমিঃ
                    </span>
                  </button>
                );
              })}
              {searchResults.length === 0 && (
                <div className="py-10 text-center text-sm text-slate-500">
                  কোনো স্টেশন পাওয়া যায়নি।
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Station Click & Train Stoppages Modal */}
      <StationModal
        station={selectedStation}
        onClose={() => setSelectedStation(null)}
        onSetFrom={(st) => {
          setFromCode(st.code);
          setHighlightedRoute(null);
          setDesktopTab('distance');
        }}
        onSetTo={(st) => {
          setToCode(st.code);
          setHighlightedRoute(null);
          setDesktopTab('distance');
        }}
        onFocusOnMap={(st) => {
          setMobileTab('map');
          setTimeout(() => {
            mapRef.current?.focusPoint(st.x, st.y, 1.45);
          }, 50);
        }}
      />

      {/* Admin Profile Modal (Desktop & Header click) */}
      <AdminProfileModal
        isOpen={adminModalOpen}
        photoUrl={adminPhoto}
        onUpdatePhoto={handleUpdateAdminPhoto}
        onClose={() => setAdminModalOpen(false)}
      />

      <OfflineIndicator />
    </div>
  );
}
