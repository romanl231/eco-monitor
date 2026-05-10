interface Props {
  params: Promise<{ id: string }>;
}

async function getStation(id: string) {
  const res = await fetch(`http://localhost:3000/api/stations/${id}`, { cache: 'no-store' });
  return res.json();
}

export default async function StationPage({ params }: Props) {
  const { id } = await params;
  const { data } = await getStation(id);
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <a href="/">← Назад</a>
      <h1>{data.station.name}</h1>
      <p>Регіон: {data.station.region} | Тип: {data.station.type}</p>
      <h2>Поточні показники</h2>
      <ul>
        <li>PM2.5: {data.measurement.pm25} мкг/м³</li>
        <li>PM10: {data.measurement.pm10} мкг/м³</li>
        <li>NO₂: {data.measurement.no2} мкг/м³</li>
        <li>AQI: {data.measurement.aqi}</li>
      </ul>
    </main>
  );
}