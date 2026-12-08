import { useCallback, useEffect, useRef, useState } from 'react';
import {
  SPEED_SECTION_BY_ID,
  SpeedSection,
  TRACK_EDGES,
  TrackEdge,
} from '../data/network';
import { STATION_BY_CODE, Station } from '../data/stations';
import { getControlPoint, haversineKm } from '../utils/formatters';

export interface LiveGpsState {
  isTracking: boolean;
  permissionError: string | null;
  lat: number | null;
  lng: number | null;
  accuracyMeters: number | null;
  speedKmH: number;
  svgX: number | null;
  svgY: number | null;
  distanceFromTrackKm: number | null;
  isOffRoute: boolean;
  snappedStation: Station | null;
  fromStation: Station | null;
  toStation: Station | null;
  progress: number;
  activeEdge: TrackEdge | null;
  activeSection: SpeedSection | null;
  lastUpdated: number | null;
}

interface PrevSample {
  lat: number;
  lng: number;
  timestamp: number;
}

function interpolateOnEdge(
  lat: number,
  lng: number
): {
  edge: TrackEdge;
  fromStation: Station;
  toStation: Station;
  t: number;
  distKm: number;
  snappedStation: Station | null;
  svgX: number;
  svgY: number;
} | null {
  let best: {
    edge: TrackEdge;
    fromStation: Station;
    toStation: Station;
    t: number;
    distKm: number;
  } | null = null;

  for (const edge of TRACK_EDGES) {
    const a = STATION_BY_CODE[edge.from];
    const b = STATION_BY_CODE[edge.to];
    if (!a || !b) continue;

    // Equirectangular projection centered on segment midpoint
    const midLatRad = (((a.lat + b.lat) / 2) * Math.PI) / 180;
    const cosLat = Math.cos(midLatRad);
    const ax = a.lng * cosLat;
    const ay = a.lat;
    const bx = b.lng * cosLat;
    const by = b.lat;
    const px = lng * cosLat;
    const py = lat;

    const abx = bx - ax;
    const aby = by - ay;
    const abLenSq = abx * abx + aby * aby;
    let t = 0;
    if (abLenSq > 1e-12) {
      t = ((px - ax) * abx + (py - ay) * aby) / abLenSq;
      t = Math.max(0, Math.min(1, t));
    }

    const projLat = a.lat + (b.lat - a.lat) * t;
    const projLng = a.lng + (b.lng - a.lng) * t;
    const distKm = haversineKm(lat, lng, projLat, projLng);

    if (!best || distKm < best.distKm) {
      best = { edge, fromStation: a, toStation: b, t, distKm };
    }
  }

  if (!best) return null;

  const { edge, fromStation, toStation, distKm } = best;
  let t = best.t;
  let snappedStation: Station | null = null;

  const distToA = haversineKm(lat, lng, fromStation.lat, fromStation.lng);
  const distToB = haversineKm(lat, lng, toStation.lat, toStation.lng);

  // Snap to station if within 500m (0.5 km)
  if (distToA <= 0.5 && distToA <= distToB) {
    t = 0;
    snappedStation = fromStation;
  } else if (distToB <= 0.5) {
    t = 1;
    snappedStation = toStation;
  }

  let svgX: number;
  let svgY: number;
  if (edge.curveOffset) {
    const { cx, cy } = getControlPoint(
      fromStation.x,
      fromStation.y,
      toStation.x,
      toStation.y,
      edge.curveOffset
    );
    const inv = 1 - t;
    svgX = inv * inv * fromStation.x + 2 * inv * t * cx + t * t * toStation.x;
    svgY = inv * inv * fromStation.y + 2 * inv * t * cy + t * t * toStation.y;
  } else {
    svgX = fromStation.x + (toStation.x - fromStation.x) * t;
    svgY = fromStation.y + (toStation.y - fromStation.y) * t;
  }

  return {
    edge,
    fromStation,
    toStation,
    t,
    distKm,
    snappedStation,
    svgX,
    svgY,
  };
}

export function useLiveGpsTracker() {
  const [state, setState] = useState<LiveGpsState>({
    isTracking: false,
    permissionError: null,
    lat: null,
    lng: null,
    accuracyMeters: null,
    speedKmH: 0,
    svgX: null,
    svgY: null,
    distanceFromTrackKm: null,
    isOffRoute: false,
    snappedStation: null,
    fromStation: null,
    toStation: null,
    progress: 0,
    activeEdge: null,
    activeSection: null,
    lastUpdated: null,
  });

  const watchIdRef = useRef<number | null>(null);
  const prevSampleRef = useRef<PrevSample | null>(null);

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    prevSampleRef.current = null;
    setState((prev) => ({ ...prev, isTracking: false }));
  }, []);

  const handlePosition = useCallback((pos: GeolocationPosition) => {
    const { latitude, longitude, accuracy, speed } = pos.coords;
    const now = pos.timestamp || Date.now();

    let speedKmH = 0;
    if (typeof speed === 'number' && !Number.isNaN(speed) && speed >= 0) {
      speedKmH = speed * 3.6;
    } else if (prevSampleRef.current) {
      const dtSec = (now - prevSampleRef.current.timestamp) / 1000;
      if (dtSec >= 1) {
        const movedKm = haversineKm(
          prevSampleRef.current.lat,
          prevSampleRef.current.lng,
          latitude,
          longitude
        );
        const raw = (movedKm / dtSec) * 3600;
        if (raw <= 180) speedKmH = raw;
      }
    }

    prevSampleRef.current = { lat: latitude, lng: longitude, timestamp: now };
    const cleanSpeed = speedKmH < 1.5 ? 0 : Math.round(speedKmH);

    const match = interpolateOnEdge(latitude, longitude);
    if (!match) return;

    const isOffRoute = match.distKm > 5;
    const activeSection = SPEED_SECTION_BY_ID[match.edge.sectionId] || null;

    setState({
      isTracking: true,
      permissionError: null,
      lat: latitude,
      lng: longitude,
      accuracyMeters: typeof accuracy === 'number' ? Math.round(accuracy) : null,
      speedKmH: cleanSpeed,
      svgX: match.svgX,
      svgY: match.svgY,
      distanceFromTrackKm: +match.distKm.toFixed(2),
      isOffRoute,
      snappedStation: match.snappedStation,
      fromStation: match.fromStation,
      toStation: match.toStation,
      progress: match.t,
      activeEdge: match.edge,
      activeSection,
      lastUpdated: now,
    });
  }, []);

  const startTracking = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        isTracking: false,
        permissionError: 'এই ডিভাইস বা ব্রাউজারে জিপিএস সুবিধা পাওয়া যায়নি।',
      }));
      return;
    }

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }

    setState((prev) => ({ ...prev, isTracking: true, permissionError: null }));

    watchIdRef.current = navigator.geolocation.watchPosition(
      handlePosition,
      (err) => {
        let msg = 'জিপিএস লোকেশন পাওয়া যায়নি।';
        if (err.code === err.PERMISSION_DENIED) {
          msg = 'লোকেশন পারমিশন দেওয়া হয়নি। ব্রাউজার সেটিংস থেকে লোকেশন চালু করুন।';
        } else if (err.code === err.TIMEOUT) {
          msg = 'জিপিএস সিগন্যাল খুঁজছে, অনুগ্রহ করে অপেক্ষা করুন।';
        }
        setState((prev) => ({
          ...prev,
          isTracking: err.code !== err.PERMISSION_DENIED,
          permissionError: msg,
        }));
      },
      {
        enableHighAccuracy: true,
        maximumAge: 2000,
        timeout: 15000,
      }
    );
  }, [handlePosition]);

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  return {
    gps: state,
    startTracking,
    stopTracking,
  };
}
