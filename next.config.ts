import type { NextConfig } from "next";

const nextConfig = {
  // Стискання відповідей
  compress: true,

  // Заголовки кешування для статичних ресурсів
  async headers() {
    return [
      {
        source: '/api/stations',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, s-maxage=60, stale-while-revalidate=300',
          },
        ],
      },
    ];
  },
};

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true', });

export default withBundleAnalyzer(nextConfig);
