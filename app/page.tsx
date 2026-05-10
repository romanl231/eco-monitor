'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';;
import { Station, Measurement } from '@/types/station';
import { stations, measurements } from '@/lib/data';
import { trackEvent } from '@/lib/analytics';
import ErrorBoundary from '@/components/ErrorBoundary';

const Map = dynamic(() => import('@/components/Map'), { ssr: false });
const Charts = dynamic(() => import('@/components/Charts'), {
      ssr: false,
      loading: () => <div style={{ padding: '2rem', color: '#94a3b8' }}>Завантаження графіків...</div>,
    });

export default function HomePage() {
  const [activeStation, setActiveStation] = useState<Station | null>(null);
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filtered = typeFilter === 'all'
    ? stations
    : stations.filter(s => s.type === typeFilter);

  const activeMeasurement = activeStation
    ? measurements.find(m => m.stationId === activeStation.id)
    : null;

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '1rem' }}>
      <h1 style={{ marginBottom: '0.5rem' }}>🌿 Екологічний моніторинг</h1>

      {/* Фільтр */}
      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        {['all', 'urban', 'industrial', 'rural'].map(t => (
          <button
            key={t}
            onClick={() => {
              setTypeFilter(t);
              trackEvent('filter_apply', { filter_type: t });
            }}
            style={{
              padding: '4px 12px',
              borderRadius: '20px',
              border: '1px solid #ccc',
              background: typeFilter === t ? '#6366f1' : 'white',
              color: typeFilter === t ? 'white' : 'black',
              cursor: 'pointer',
            }}
          >
            {t === 'all' ? 'Всі' : t === 'urban' ? 'Міські' : t === 'industrial' ? 'Промислові' : 'Сільські'}
          </button>
        ))}
        {activeStation && (
          <button
            onClick={() => setActiveStation(null)}
            style={{ marginLeft: 'auto', padding: '4px 12px', cursor: 'pointer' }}
          >
            ✕ Скинути вибір
          </button>
        )}
      </div>

      {/* Layout: карта + графіки */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: '1rem', height: '80vh' }}>
        <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
          <ErrorBoundary fallback={<div>Карта недоступна</div>}>
            <Map
              stations={filtered}
              measurements={measurements}
              activeStation={activeStation}
              onSelectStation={setActiveStation}
            />
          </ErrorBoundary>
        </div>

        <div style={{
          overflowY: 'auto',
          padding: '1rem',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
          background: '#fafafa',
        }}>
          {activeMeasurement && activeStation ? (
            <ErrorBoundary fallback={<div>Графіки недоступні</div>}>
              <Charts measurement={activeMeasurement} stationName={activeStation.name} />
            </ErrorBoundary>
          ) : (
            <div style={{ color: '#94a3b8', marginTop: '2rem', textAlign: 'center' }}>
              👆 Оберіть станцію на карті
            </div>
          )}
        </div>
      </div>
    </main>
  );
}