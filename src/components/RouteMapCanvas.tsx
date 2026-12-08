import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Crosshair, Layers, LocateFixed, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  PathResult,
  RAILWAY_BRIDGES,
  RailwayRoute,
  TRACK_EDGES,
  TrackEdge,
} from '../data/network';
import { MAP_HEIGHT, MAP_WIDTH, STATION_BY_CODE, STATIONS, Station } from '../data/stations';
import { LiveGpsState } from '../hooks/useLiveGpsTracker';
import { getControlPoint, getStationClassMeta, toBanglaDigits } from '../utils/formatters';

export interface RouteMapHandle {
  focusPoint: (svgX: number, svgY: number, scale?: number) => void;
  focusStations: (codes: string[]) => void;
  resetView: () => void;
}

interface RouteMapCanvasProps {
  selectedStationCode: string | null;
  fromCode: string | null;
  toCode: string | null;
  activePath: PathResult | null;
  highlightedRoute: RailwayRoute | null;
  gps: LiveGpsState;
  pickMode: 'from' | 'to' | null;
  onStationSelect: (station: Station) => void;
  onLocateMe: () => void;
}

function getEdgePathD(edge: TrackEdge): string {
  const a = STATION_BY_CODE[edge.from];
  const b = STATION_BY_CODE[edge.to];
  if (!a || !b) return '';
  if (edge.curveOffset) {
    const { cx, cy } = getControlPoint(a.x, a.y, b.x, b.y, edge.curveOffset);
    return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
  }
  return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
}

function getParallelOffsets(edge: TrackEdge, offset = 2.6): [string, string] {
  const a = STATION_BY_CODE[edge.from];
  const b = STATION_BY_CODE[edge.to];
  if (!a || !b) return ['', ''];
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * offset;
  const ny = (dx / len) * offset;
  return [
    `M ${a.x + nx} ${a.y + ny} L ${b.x + nx} ${b.y + ny}`,
    `M ${a.x - nx} ${a.y - ny} L ${b.x - nx} ${b.y - ny}`,
  ];
}

function getLabelAnchorProps(station: Station): {
  x: number;
  y: number;
  textAnchor: 'start' | 'end' | 'middle';
  kmY: number;
} {
  const gap = 10;
  switch (station.labelPos) {
    case 'r':
      return { x: station.x + gap, y: station.y - 1, textAnchor: 'start', kmY: station.y + 9.5 };
    case 'l':
      return { x: station.x - gap, y: station.y - 1, textAnchor: 'end', kmY: station.y + 9.5 };
    case 't':
      return { x: station.x, y: station.y - 17, textAnchor: 'middle', kmY: station.y - 7 };
    case 'b':
      return { x: station.x, y: station.y + 17, textAnchor: 'middle', kmY: station.y + 27 };
    case 'tr':
      return { x: station.x + 9, y: station.y - 15, textAnchor: 'start', kmY: station.y - 5 };
    case 'tl':
      return { x: station.x - 9, y: station.y - 15, textAnchor: 'end', kmY: station.y - 5 };
    case 'br':
      return { x: station.x + 9, y: station.y + 15, textAnchor: 'start', kmY: station.y + 25 };
    case 'bl':
      return { x: station.x - 9, y: station.y + 15, textAnchor: 'end', kmY: station.y + 25 };
  }
}

export const RouteMapCanvas = forwardRef<RouteMapHandle, RouteMapCanvasProps>(
  function RouteMapCanvas(
    {
      selectedStationCode,
      fromCode,
      toCode,
      activePath,
      highlightedRoute,
      gps,
      pickMode,
      onStationSelect,
      onLocateMe,
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [transform, setTransform] = useState({ x: 0, y: 0, scale: 0.35 });
    const [showLegend, setShowLegend] = useState(false);
    const [showKmLabels, setShowKmLabels] = useState(true);
    const hasInitializedRef = useRef(false);

    // Touch/mouse pan & pinch state
    const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
    const dragOriginRef = useRef<{
      startX: number;
      startY: number;
      tx: number;
      ty: number;
      moved: boolean;
    } | null>(null);
    const pinchOriginRef = useRef<{
      dist: number;
      midX: number;
      midY: number;
      scale: number;
      tx: number;
      ty: number;
    } | null>(null);

    const clampScale = (s: number) => Math.min(4.2, Math.max(0.18, s));

    const computeFitAll = useCallback(() => {
      const el = containerRef.current;
      if (!el) return { x: 0, y: 0, scale: 0.3 };
      const rect = el.getBoundingClientRect();
      const pad = 20;
      const scaleX = (rect.width - pad * 2) / MAP_WIDTH;
      const scaleY = (rect.height - pad * 2) / MAP_HEIGHT;
      const scale = clampScale(Math.min(scaleX, scaleY));
      const x = (rect.width - MAP_WIDTH * scale) / 2;
      const y = (rect.height - MAP_HEIGHT * scale) / 2;
      return { x, y, scale };
    }, []);

    useEffect(() => {
      if (hasInitializedRef.current) return;
      const timer = requestAnimationFrame(() => {
        setTransform(computeFitAll());
        hasInitializedRef.current = true;
      });
      return () => cancelAnimationFrame(timer);
    }, [computeFitAll]);

    const focusPoint = useCallback((svgX: number, svgY: number, targetScale?: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setTransform((prev) => {
        const s = clampScale(targetScale ?? Math.max(prev.scale, 1.05));
        return {
          scale: s,
          x: rect.width / 2 - svgX * s,
          y: rect.height / 2 - svgY * s,
        };
      });
    }, []);

    const focusStations = useCallback(
      (codes: string[]) => {
        const el = containerRef.current;
        if (!el || codes.length === 0) return;
        const pts = codes.map((c) => STATION_BY_CODE[c]).filter(Boolean);
        if (pts.length === 0) return;
        if (pts.length === 1) {
          focusPoint(pts[0].x, pts[0].y, 1.15);
          return;
        }
        let minX = Infinity,
          minY = Infinity,
          maxX = -Infinity,
          maxY = -Infinity;
        for (const p of pts) {
          if (p.x < minX) minX = p.x;
          if (p.y < minY) minY = p.y;
          if (p.x > maxX) maxX = p.x;
          if (p.y > maxY) maxY = p.y;
        }
        const rect = el.getBoundingClientRect();
        const pad = 90;
        const spanW = Math.max(220, maxX - minX + pad * 2);
        const spanH = Math.max(220, maxY - minY + pad * 2);
        const s = clampScale(Math.min((rect.width - 32) / spanW, (rect.height - 64) / spanH, 1.6));
        const cx = (minX + maxX) / 2;
        const cy = (minY + maxY) / 2;
        setTransform({
          scale: s,
          x: rect.width / 2 - cx * s,
          y: rect.height / 2 - cy * s,
        });
      },
      [focusPoint]
    );

    const resetView = useCallback(() => {
      setTransform(computeFitAll());
    }, [computeFitAll]);

    useImperativeHandle(
      ref,
      () => ({
        focusPoint,
        focusStations,
        resetView,
      }),
      [focusPoint, focusStations, resetView]
    );

    const handleZoomBy = (factor: number) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      setTransform((prev) => {
        const nextScale = clampScale(prev.scale * factor);
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: cx - (cx - prev.x) * ratio,
          y: cy - (cy - prev.y) * ratio,
        };
      });
    };

    const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      setTransform((prev) => {
        const nextScale = clampScale(prev.scale * factor);
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: mx - (mx - prev.x) * ratio,
          y: my - (my - prev.y) * ratio,
        };
      });
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest('button[data-map-control="true"]')) return;
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointersRef.current.size === 1) {
        dragOriginRef.current = {
          startX: e.clientX,
          startY: e.clientY,
          tx: transform.x,
          ty: transform.y,
          moved: false,
        };
        pinchOriginRef.current = null;
      } else if (pointersRef.current.size === 2) {
        const pts = Array.from(pointersRef.current.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        const el = containerRef.current;
        const rect = el?.getBoundingClientRect();
        const midX = (pts[0].x + pts[1].x) / 2 - (rect?.left ?? 0);
        const midY = (pts[0].y + pts[1].y) / 2 - (rect?.top ?? 0);
        pinchOriginRef.current = {
          dist,
          midX,
          midY,
          scale: transform.scale,
          tx: transform.x,
          ty: transform.y,
        };
        dragOriginRef.current = null;
      }
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!pointersRef.current.has(e.pointerId)) return;
      pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointersRef.current.size === 2 && pinchOriginRef.current) {
        const pts = Array.from(pointersRef.current.values());
        const newDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        const p = pinchOriginRef.current;
        const nextScale = clampScale(p.scale * (newDist / p.dist));
        const ratio = nextScale / p.scale;
        const el = containerRef.current;
        const rect = el?.getBoundingClientRect();
        const curMidX = (pts[0].x + pts[1].x) / 2 - (rect?.left ?? 0);
        const curMidY = (pts[0].y + pts[1].y) / 2 - (rect?.top ?? 0);
        setTransform({
          scale: nextScale,
          x: curMidX - (p.midX - p.tx) * ratio,
          y: curMidY - (p.midY - p.ty) * ratio,
        });
      } else if (pointersRef.current.size === 1 && dragOriginRef.current) {
        const dx = e.clientX - dragOriginRef.current.startX;
        const dy = e.clientY - dragOriginRef.current.startY;
        if (Math.hypot(dx, dy) > 4) {
          dragOriginRef.current.moved = true;
        }
        setTransform((prev) => ({
          ...prev,
          x: dragOriginRef.current!.tx + dx,
          y: dragOriginRef.current!.ty + dy,
        }));
      }
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      pointersRef.current.delete(e.pointerId);
      if (pointersRef.current.size < 2) {
        pinchOriginRef.current = null;
      }
      if (pointersRef.current.size === 0) {
        setTimeout(() => {
          dragOriginRef.current = null;
        }, 40);
      }
    };

    const activePathEdgeIds = useMemo(() => {
      return new Set((activePath?.edges || []).map((e) => e.id));
    }, [activePath]);

    const activePathStationSet = useMemo(() => {
      return new Set(activePath?.stationCodes || []);
    }, [activePath]);

    const highlightedRouteStationSet = useMemo(() => {
      return new Set(highlightedRoute?.stationCodes || []);
    }, [highlightedRoute]);

    const highlightedRouteEdgeIds = useMemo(() => {
      if (!highlightedRoute) return new Set<string>();
      const set = new Set<string>();
      const codes = highlightedRoute.stationCodes;
      for (let i = 0; i < codes.length - 1; i++) {
        const key = [codes[i], codes[i + 1]].sort().join('--');
        set.add(key);
      }
      if (highlightedRoute.id === 'mzra-isd-chord') {
        set.add(['MZRA', 'ISD'].sort().join('--'));
        set.add(['MZRA', 'ISDB'].sort().join('--'));
        set.add(['ISD', 'ISDB'].sort().join('--'));
      }
      if (highlightedRoute.id === 'sgn-bhgj') {
        set.add(['RDA', 'PMBL'].sort().join('--'));
        set.add(['SGN', 'PMBL'].sort().join('--'));
      }
      if (highlightedRoute.id === 'aup-cnbj') {
        set.add(['AUAB', 'CNBJ'].sort().join('--'));
      }
      return set;
    }, [highlightedRoute]);

    const hasFocusOverlay = Boolean(activePath && activePath.edges.length > 0) || Boolean(highlightedRoute);

    return (
      <div
        ref={containerRef}
        className="relative w-full h-full overflow-hidden bg-white select-none touch-none"
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >

        {/* Pick Mode Banner */}
        {pickMode && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-medium shadow-lg flex items-center gap-2">
            <Crosshair className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {pickMode === 'from'
                ? 'ম্যাপ থেকে শুরুর স্টেশনে ট্যাপ করুন'
                : 'ম্যাপ থেকে গন্তব্য স্টেশনে ট্যাপ করুন'}
            </span>
          </div>
        )}

        {/* Zoom & Map Controls (right edge, thumb friendly) */}
        <div className="absolute right-3 bottom-4 z-20 flex flex-col gap-2">
          <button
            type="button"
            data-map-control="true"
            onClick={onLocateMe}
            title="আমার অবস্থান"
            className={`min-h-[44px] px-3 rounded-2xl shadow-lg border flex items-center gap-1.5 text-xs font-semibold transition-transform active:scale-95 ${
              gps.isTracking
                ? 'bg-blue-600 text-white border-blue-500'
                : 'bg-white/95 text-slate-800 border-slate-200 backdrop-blur-md'
            }`}
          >
            <LocateFixed className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">আমার অবস্থান</span>
            <span className="sm:hidden">অবস্থান</span>
          </button>

          <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-lg flex flex-col overflow-hidden">
            <button
              type="button"
              data-map-control="true"
              onClick={() => handleZoomBy(1.3)}
              aria-label="জুম ইন"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-700 hover:bg-slate-100 active:bg-slate-200 border-b border-slate-100"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-map-control="true"
              onClick={() => handleZoomBy(0.76)}
              aria-label="জুম আউট"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-700 hover:bg-slate-100 active:bg-slate-200 border-b border-slate-100"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-map-control="true"
              onClick={resetView}
              aria-label="সম্পূর্ণ ম্যাপ দেখুন"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-700 hover:bg-slate-100 active:bg-slate-200"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Map Legend & Km Toggle (bottom-left) */}
        <div className="absolute left-3 bottom-4 z-20 flex flex-col items-start gap-2">
          {showLegend && (
            <div className="bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xl p-3 text-xs text-slate-700 w-60 space-y-2">
              <div className="font-semibold text-slate-900 border-b border-slate-100 pb-1.5 flex items-center justify-between">
                <span>ম্যাপ নির্দেশিকা</span>
                <button
                  type="button"
                  data-map-control="true"
                  onClick={() => setShowKmLabels((v) => !v)}
                  className="text-[11px] font-medium text-emerald-700 hover:underline"
                >
                  {showKmLabels ? 'কিঃমিঃ লুকান' : 'কিঃমিঃ দেখান'}
                </button>
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-yellow-400 border border-amber-800 shrink-0" />
                  <span>এ শ্রেণি (Class A)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-600 border border-blue-950 shrink-0" />
                  <span>বি শ্রেণি (Class B)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 border border-red-900 shrink-0" />
                  <span>ডি শ্রেণি / হল্ট (Class D)</span>
                </div>
                <div className="flex items-center gap-2 pt-1 border-t border-slate-100">
                  <span className="w-6 h-2 border-y-[2.5px] border-slate-700 shrink-0" />
                  <span>ডাবল লাইন (আব্দুলপুর–দর্শনা, সান্তাহার)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-1 bg-slate-600 rounded-full shrink-0" />
                  <span>সিঙ্গেল লাইন / কর্ড সংযোগ</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-6 h-3 rounded bg-sky-100 border border-sky-600 flex items-center justify-center text-[9px] font-bold text-sky-900 shrink-0">
                    সেতু
                  </span>
                  <span>প্রধান রেল সেতু (৫টি)</span>
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            data-map-control="true"
            onClick={() => setShowLegend((v) => !v)}
            className="min-h-[44px] px-3 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg flex items-center gap-2 text-xs font-semibold text-slate-800 active:scale-95 transition-transform"
          >
            <Layers className="w-4 h-4 text-emerald-700" />
            <span>নির্দেশিকা</span>
          </button>
        </div>

        {/* Transformed SVG Scene */}
        <div
          style={{
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
            transformOrigin: '0 0',
          }}
          className="will-change-transform"
        >
          <svg
            width={MAP_WIDTH}
            height={MAP_HEIGHT}
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="overflow-visible"
          >
            <defs>
              <filter id="pathGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#10B981" floodOpacity="0.65" />
              </filter>
            </defs>

            {/* Zone watermark title inside canvas */}
            <g transform="translate(1850, 90)">
              <text
                x="0"
                y="0"
                className="fill-slate-800 font-bold"
                style={{ fontSize: 34 }}
              >
                বাংলাদেশ রেলওয়ে · পশ্চিমাঞ্চল
              </text>
              <text
                x="0"
                y="34"
                className="fill-slate-500 font-medium"
                style={{ fontSize: 18 }}
              >
                রুট ম্যাপ ও কিঃমিঃ চেইনেজ (WTT-54)
              </text>
            </g>

            {/* 1. Base Track Edges */}
            <g>
              {TRACK_EDGES.map((edge) => {
                const isPathActive = activePathEdgeIds.has(edge.id);
                const isRouteActive = highlightedRouteEdgeIds.has(edge.id);
                const dimmed = hasFocusOverlay && !isPathActive && !isRouteActive;
                const opacity = dimmed ? 0.22 : 1;

                if (edge.trackType === 'double') {
                  const [d1, d2] = getParallelOffsets(edge, 4.6);
                  const dCenter = getEdgePathD(edge);
                  return (
                    <g key={edge.id} opacity={opacity}>
                      <path
                        d={dCenter}
                        fill="none"
                        stroke="#CBD5E1"
                        strokeWidth={16}
                        strokeLinecap="round"
                      />
                      <path
                        d={d1}
                        fill="none"
                        stroke={isPathActive ? '#059669' : isRouteActive ? highlightedRoute?.color : '#1E293B'}
                        strokeWidth={4.5}
                        strokeLinecap="round"
                      />
                      <path
                        d={d2}
                        fill="none"
                        stroke={isPathActive ? '#059669' : isRouteActive ? highlightedRoute?.color : '#1E293B'}
                        strokeWidth={4.5}
                        strokeLinecap="round"
                      />
                    </g>
                  );
                }

                const d = getEdgePathD(edge);
                const strokeColor = isPathActive
                  ? '#059669'
                  : isRouteActive && highlightedRoute
                  ? highlightedRoute.color
                  : edge.trackType === 'chord'
                  ? '#4F46E5'
                  : '#334155';

                return (
                  <g key={edge.id} opacity={opacity}>
                    {(isPathActive || isRouteActive) && (
                      <path
                        d={d}
                        fill="none"
                        stroke={isPathActive ? '#6EE7B7' : '#BAE6FD'}
                        strokeWidth={18}
                        strokeLinecap="round"
                      />
                    )}
                    <path
                      d={d}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={isPathActive || isRouteActive ? 8.8 : edge.trackType === 'chord' ? 6.8 : 6.4}
                      strokeLinecap="round"
                    />
                  </g>
                );
              })}
            </g>

            {/* Majhgram - Ishwardi / ISDB Junction Callout */}
            <g transform="translate(880, 1558)">
              <text
                x="0"
                y="0"
                textAnchor="middle"
                className="fill-indigo-700 font-semibold"
                style={{ fontSize: 10 }}
              >
                মাঝগ্রাম–ঈশ্বরদী কর্ড
              </text>
            </g>

            {/* 2. Five Major Railway Bridges directly over the track lines */}
            <g>
              {RAILWAY_BRIDGES.map((bridge) => {
                const a = STATION_BY_CODE[bridge.fromCode];
                const b = STATION_BY_CODE[bridge.toCode];
                if (!a || !b) return null;
                const mx = (a.x + b.x) / 2;
                const my = (a.y + b.y) / 2;
                let angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
                if (angle > 90 || angle < -90) angle += 180;

                // Keep label cleanly offset perpendicular to track
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const len = Math.hypot(dx, dy) || 1;
                const labelOffset =
                  bridge.id === 'hardinge'
                    ? -66
                    : bridge.id === 'rupsha'
                    ? -72
                    : bridge.id === 'jamuna'
                    ? -30
                    : bridge.id === 'padma'
                    ? -28
                    : -26;
                const lx = mx + (-dy / len) * labelOffset;
                const ly = my + (dx / len) * labelOffset;

                return (
                  <g key={bridge.id}>
                    {/* River water ribbon crossing underneath */}
                    <g transform={`translate(${mx}, ${my}) rotate(${angle})`}>
                      <path
                        d="M -6 -28 Q 4 -12 -4 0 Q -12 12 -2 28"
                        fill="none"
                        stroke="#7DD3FC"
                        strokeWidth={14}
                        strokeLinecap="round"
                        opacity={0.75}
                      />
                      {/* Steel Truss Bridge Icon over Track */}
                      <rect
                        x={-26}
                        y={-9}
                        width={52}
                        height={18}
                        rx={3}
                        fill="#EFF6FF"
                        stroke="#0369A1"
                        strokeWidth={2}
                      />
                      <path
                        d="M -24 7 L -16 -7 L -8 7 L 0 -7 L 8 7 L 16 -7 L 24 7"
                        fill="none"
                        stroke="#0284C7"
                        strokeWidth={2}
                        strokeLinejoin="round"
                      />
                      <line x1={-26} y1={0} x2={26} y2={0} stroke="#0F172A" strokeWidth={2.2} />
                      <rect x={-28} y={5} width={5} height={7} fill="#0F172A" />
                      <rect x={23} y={5} width={5} height={7} fill="#0F172A" />
                    </g>

                    {/* Bridge name badge */}
                    <g transform={`translate(${lx}, ${ly})`}>
                      <rect
                        x={-48}
                        y={-11}
                        width={96}
                        height={18}
                        rx={6}
                        fill="#0369A1"
                      />
                      <text
                        x={0}
                        y={2}
                        textAnchor="middle"
                        className="fill-white font-semibold"
                        style={{ fontSize: 10 }}
                      >
                        {bridge.nameBn}
                      </text>
                    </g>
                  </g>
                );
              })}
            </g>

            {/* 3. Stations & Non-Overlapping Labels */}
            <g>
              {STATIONS.map((station) => {
                const clsMeta = getStationClassMeta(station.stationClass);
                const isSelected = selectedStationCode === station.code;
                const isFrom = fromCode === station.code;
                const isTo = toCode === station.code;
                const inPath = activePathStationSet.has(station.code);
                const inRoute = highlightedRouteStationSet.has(station.code);
                const dimmed = hasFocusOverlay && !inPath && !inRoute && !isFrom && !isTo && !isSelected;

                const isJunction =
                  station.nameBn.includes('জং') ||
                  station.nameBn.includes('জংশন') ||
                  ['KLN', 'DA', 'JS', 'RJHI', 'BGC', 'DGP', 'PBNA', 'FDP', 'PCGH', 'BQX', 'MOGA', 'MZRA', 'ISDB', 'KSNI'].includes(
                    station.code
                  );

                const dotR = isJunction ? 8.8 : station.stationClass === 'D' ? 5.6 : 6.8;
                const lbl = getLabelAnchorProps(station);

                return (
                  <g
                    key={station.code}
                    opacity={dimmed ? 0.3 : 1}
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (dragOriginRef.current?.moved) return;
                      onStationSelect(station);
                    }}
                  >
                    {/* Invisible generous tap target */}
                    <circle cx={station.x} cy={station.y} r={16} fill="transparent" />

                    {/* Origin / Destination / Selected Halo */}
                    {(isFrom || isTo || isSelected) && (
                      <circle
                        cx={station.x}
                        cy={station.y}
                        r={14.5}
                        fill="none"
                        stroke={isFrom ? '#059669' : isTo ? '#D97706' : '#0F172A'}
                        strokeWidth={3.2}
                      />
                    )}

                    {/* Station classification colored dot */}
                    <circle
                      cx={station.x}
                      cy={station.y}
                      r={dotR}
                      fill={clsMeta.dotColor}
                      stroke={clsMeta.ringColor}
                      strokeWidth={isJunction ? 2.4 : 1.8}
                    />

                    {/* Station Name + Chainage (km) */}
                    <text
                      x={lbl.x}
                      y={lbl.y}
                      textAnchor={lbl.textAnchor}
                      className={
                        isFrom || isTo || isSelected
                          ? 'fill-slate-950 font-bold'
                          : isJunction
                          ? 'fill-slate-900 font-bold'
                          : 'fill-slate-800 font-medium'
                      }
                      style={{
                        fontSize: isJunction ? 12.5 : 10.8,
                        paintOrder: 'stroke',
                        stroke: '#FFFFFF',
                        strokeWidth: 3.5,
                        strokeLinejoin: 'round',
                      }}
                    >
                      {station.nameBn}
                    </text>

                    {showKmLabels && (
                      <text
                        x={lbl.x}
                        y={lbl.kmY}
                        textAnchor={lbl.textAnchor}
                        className="fill-slate-500 font-numeric"
                        style={{
                          fontSize: 8.6,
                          paintOrder: 'stroke',
                          stroke: '#FFFFFF',
                          strokeWidth: 2.5,
                        }}
                      >
                        {toBanglaDigits(station.km.toFixed(2))} কিঃমিঃ
                      </text>
                    )}
                  </g>
                );
              })}
            </g>

            {/* 4. Live GPS Pulsing Blue Marker (Station-to-Station Interpolated) */}
            {gps.isTracking && gps.svgX !== null && gps.svgY !== null && (
              <g transform={`translate(${gps.svgX}, ${gps.svgY})`}>
                <circle r={24} fill="#3B82F6" opacity={0.22}>
                  <animate attributeName="r" values="12;32;12" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.38;0.06;0.38" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle r={10} fill="#2563EB" stroke="#FFFFFF" strokeWidth={3.5} />
              </g>
            )}
          </svg>
        </div>
      </div>
    );
  }
);
