export function trackEvent(action: string, params?: Record<string, string | number>) {
  if (typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', action, params);
}