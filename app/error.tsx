'use client';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main style={{ textAlign: 'center', padding: '4rem', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '4rem', margin: 0 }}>500</h1>
      <p>Серверна помилка: {error.message}</p>
      <button onClick={reset}>Спробувати знову</button>
    </main>
  );
}