import { Station, Measurement } from '@/types/station';

export const stations: Station[] = [
  { id: '1', name: 'Київ Центр', lat: 50.45, lng: 30.52, type: 'urban', region: 'Київ' },
  { id: '2', name: 'Харків Індустріальний', lat: 49.99, lng: 36.23, type: 'industrial', region: 'Харків' },
  { id: '3', name: 'Львів Парк', lat: 49.84, lng: 24.03, type: 'urban', region: 'Львів' },
  { id: '4', name: 'Одеса Порт', lat: 46.48, lng: 30.73, type: 'industrial', region: 'Одеса' },
  { id: '5', name: 'Дніпро Жилмасив', lat: 48.46, lng: 35.04, type: 'urban', region: 'Дніпро' },
  { id: '6', name: 'Запоріжжя Заводський', lat: 47.84, lng: 35.14, type: 'industrial', region: 'Запоріжжя' },
  { id: '7', name: 'Суми Сільська', lat: 50.91, lng: 34.79, type: 'rural', region: 'Суми' },
];

export const measurements: Measurement[] = stations.map(s => ({
  stationId: s.id,
  timestamp: new Date().toISOString(),
  pm25: Math.round(10 + Math.random() * 80),
  pm10: Math.round(20 + Math.random() * 100),
  no2: Math.round(5 + Math.random() * 60),
  co: Math.round(1 + Math.random() * 10),
  aqi: Math.round(30 + Math.random() * 150),
}));