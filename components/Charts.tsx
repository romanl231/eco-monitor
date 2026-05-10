'use client';

import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Measurement } from '@/types/station';

// Генерація часового ряду за останні 7 днів для лінійного графіка
function generateTimeSeries(base: Measurement) {
  return Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
      date: date.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit' }),
      pm25: Math.round(base.pm25 * (0.7 + Math.random() * 0.6)),
      pm10: Math.round(base.pm10 * (0.7 + Math.random() * 0.6)),
      no2:  Math.round(base.no2  * (0.7 + Math.random() * 0.6)),
    };
  });
}

interface Props {
  measurement: Measurement;
  stationName: string;
}

export default function Charts({ measurement, stationName }: Props) {
  const timeSeries = generateTimeSeries(measurement);

  const pieData = [
    { name: 'PM2.5', value: measurement.pm25, color: '#6366f1' },
    { name: 'PM10',  value: measurement.pm10, color: '#f59e0b' },
    { name: 'NO₂',   value: measurement.no2,  color: '#10b981' },
    { name: 'CO',    value: measurement.co,   color: '#ef4444' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <h3 style={{ margin: 0 }}>{stationName}</h3>

      {/* Лінійний графік — динаміка за 7 днів */}
      <div>
        <h4 style={{ marginBottom: '0.5rem' }}>Динаміка показників (7 днів)</h4>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={timeSeries}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="pm25" stroke="#6366f1" name="PM2.5" dot={false} />
            <Line type="monotone" dataKey="pm10" stroke="#f59e0b" name="PM10"  dot={false} />
            <Line type="monotone" dataKey="no2"  stroke="#10b981" name="NO₂"   dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Стовпчикова — поточні значення */}
      <div>
        <h4 style={{ marginBottom: '0.5rem' }}>Поточні показники</h4>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={pieData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="value" name="мкг/м³" radius={[4, 4, 0, 0]}>
              {pieData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Кругова — структура забруднення */}
      <div>
        <h4 style={{ marginBottom: '0.5rem' }}>Структура забруднення</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={({ name, percent }) => `${name} ${(percent ? percent : 1 * 100).toFixed(0)}%`}
            >
              {pieData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}