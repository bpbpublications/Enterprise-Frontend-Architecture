/**
 * A thin wrapper around the `web-vitals` library so every app reports the
 * same metrics the same way, rather than each team wiring up its own
 * PerformanceObserver code. See docs/deployment-standards.md, "Monitoring
 * & observability" - in production this forwards to Sentry/analytics; in
 * development it just logs, which is what `sink` defaults to.
 *
 * Deliberately a dynamic import inside the function, not a static import
 * at the top of the file: web-vitals should never be part of the initial
 * bundle's critical path (see Chapter 4's code-splitting section) - it
 * loads after the app is already interactive.
 */
export interface WebVitalMetric {
  name: 'CLS' | 'FCP' | 'INP' | 'LCP' | 'TTFB';
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  id: string;
}

export type WebVitalsSink = (metric: WebVitalMetric) => void;

const defaultSink: WebVitalsSink = (metric) => {
  // eslint-disable-next-line no-console
  console.info(`[web-vitals] ${metric.name}: ${metric.value.toFixed(2)} (${metric.rating})`);
};

export async function reportWebVitals(sink: WebVitalsSink = defaultSink): Promise<void> {
  const { onCLS, onFCP, onINP, onLCP, onTTFB } = await import('web-vitals');

  onCLS(sink);
  onFCP(sink);
  onINP(sink);
  onLCP(sink);
  onTTFB(sink);
}
