// Без cache: 'no-store' = Next.js автоматично зробить SSG (статичну генерацію)
export default function AboutPage() {
  return (
    <main style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Про проєкт</h1>
      <p>Система моніторингу якості повітря по регіонах України.</p>
      <h2>Забруднювачі</h2>
      <ul>
        <li><strong>PM2.5</strong> — дрібні тверді частинки (небезпечні для легень)</li>
        <li><strong>PM10</strong> — зважені частинки</li>
        <li><strong>NO₂</strong> — діоксид азоту (від транспорту)</li>
        <li><strong>CO</strong> — чадний газ</li>
        <li><strong>AQI</strong> — загальний індекс якості повітря</li>
      </ul>
    </main>
  );
}