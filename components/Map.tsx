// components/Map.tsx
import dynamic from 'next/dynamic';

const Map = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => (
    <div style={{ height: '100%', display: 'grid', placeItems: 'center', background: '#f1f5f9', borderRadius: '8px' }}>
      Завантаження карти...
    </div>
  ),
});

export default Map;