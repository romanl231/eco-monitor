// components/MapComponent.tsx
'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Station, Measurement } from '@/types/station';
import { trackEvent } from '@/lib/analytics';

// Фікс стандартної проблеми з іконками Leaflet у Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Колір маркера залежно від AQI
function getMarkerColor(aqi: number): string {
  if (aqi <= 50)  return '#22c55e'; // добрий
  if (aqi <= 100) return '#eab308'; // помірний
  if (aqi <= 200) return '#f97316'; // шкідливий
  return '#ef4444';                 // небезпечний
}

function createColoredIcon(color: string, isActive: boolean) {
  return L.divIcon({
    className: '',
    html: `<div style="
      width: ${isActive ? 20 : 14}px;
      height: ${isActive ? 20 : 14}px;
      border-radius: 50%;
      background: ${color};
      border: 2px solid white;
      box-shadow: 0 0 ${isActive ? 8 : 4}px ${color};
      transition: all 0.2s;
    "></div>`,
    iconSize: [isActive ? 20 : 14, isActive ? 20 : 14],
    iconAnchor: [isActive ? 10 : 7, isActive ? 10 : 7],
  });
}

// Автоцентрування при зміні активної станції
function FlyToStation({ station }: { station: Station | null }) {
  const map = useMap();
  useEffect(() => {
    if (station) {
      map.flyTo([station.lat, station.lng], 10, { duration: 1 });
    }
  }, [station, map]);
  return null;
}

interface Props {
  stations: Station[];
  measurements: Measurement[];
  activeStation: Station | null;
  onSelectStation: (station: Station) => void;
}

export default function MapComponent({ stations, measurements, activeStation, onSelectStation }: Props) {
  return (
    <MapContainer
      center={[49.0, 31.5]}
      zoom={6}
      style={{ height: '100%', width: '100%', borderRadius: '8px' }}
    >
      <TileLayer
        attribution='&copy; <parameter name="query">OpenStreetMap</parameter>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyToStation station={activeStation} />
      {stations.map(station => {
        const m = measurements.find(m => m.stationId === station.id);
        const aqi = m?.aqi ?? 0;
        const color = getMarkerColor(aqi);
        const isActive = activeStation?.id === station.id;

        return (
          <Marker
            key={station.id}
            position={[station.lat, station.lng]}
            icon={createColoredIcon(color, isActive)}
            eventHandlers={{ click: () => {
              onSelectStation(station);
              trackEvent('station_view', { station_id: station.id, station_name: station.name });
            } }}
          >
            <Popup>
              <strong>{station.name}</strong><br />
              Регіон: {station.region}<br />
              AQI: <span style={{ color }}>{aqi}</span><br />
              PM2.5: {m?.pm25} мкг/м³
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}