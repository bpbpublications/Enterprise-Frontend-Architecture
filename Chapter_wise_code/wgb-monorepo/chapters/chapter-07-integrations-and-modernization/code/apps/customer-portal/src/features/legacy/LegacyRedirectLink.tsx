import type { ReactNode } from 'react';

export interface LegacyRedirectLinkProps {
  /** A route on the legacy system, e.g. '/address-update'. */
  legacyPath: string;
  children: ReactNode;
}

/**
 * Chapter 7's Strangler Fig case study, in code: "A prominent North
 * American bank continues to utilize its legacy application for customer
 * address updates... The approach involves redirecting users to the
 * legacy application in a new window, ensuring that the appropriate
 * authentication tokens are managed for secure access."
 *
 * This is deliberately NOT a full second legacy app rebuilt inside this
 * monorepo (that would be simulating a problem, not solving one) - it's
 * the *integration boundary* itself: a link that opens the legacy system
 * in a new tab, carrying a short-lived handoff token instead of silently
 * relying on shared cookies/localStorage, per the book's guidance that
 * "direct state sharing between applications should be avoided; instead,
 * coordination should occur through well-defined contracts."
 *
 * There is no real legacy system to point this at in this repo - see this
 * chapter's README for what a production version would need
 * (a `/legacy-handoff` endpoint on bff-customer minting a short-lived,
 * single-use token).
 */
export function LegacyRedirectLink({ legacyPath, children }: LegacyRedirectLinkProps) {
  const legacyBaseUrl = import.meta.env['VITE_LEGACY_APP_BASE_URL'] as string | undefined;

  function handleClick() {
    if (!legacyBaseUrl) {
      console.warn(
        'VITE_LEGACY_APP_BASE_URL is not set - nothing to redirect to in this environment.',
      );
      return;
    }

    // In production this token comes from a bff-customer endpoint that
    // exchanges the current session for a short-lived, single-use legacy
    // handoff token - never the customer-portal session token itself.
    const handoffToken = 'demo-handoff-token';
    const url = `${legacyBaseUrl}${legacyPath}?handoffToken=${encodeURIComponent(handoffToken)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <button type="button" onClick={handleClick} className="wgb-legacy-link">
      {children}
    </button>
  );
}
