/**
 * Shown while a lazy route's chunk is downloading. Deliberately not a
 * generic spinner-in-the-middle-of-the-screen - it renders inside the
 * existing AppLayout, so the header/nav don't disappear and re-appear
 * (that layout shift is exactly what Core Web Vitals' CLS metric
 * penalizes - see docs/coding-standards.md and this chapter's README).
 */
export function RouteLoadingFallback() {
  return (
    <div role="status" aria-live="polite" style={{ padding: 24 }}>
      Loading…
    </div>
  );
}
