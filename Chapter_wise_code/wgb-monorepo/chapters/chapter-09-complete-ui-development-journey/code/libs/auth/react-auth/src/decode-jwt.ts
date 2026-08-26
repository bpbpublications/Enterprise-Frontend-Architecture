/**
 * Decodes (does NOT verify) a JWT's payload for display purposes only -
 * e.g. showing the signed-in user's name, or letting ProtectedRoute make a
 * quick client-side UX decision about which nav items to show. Real
 * authorization is never decided from this - every protected endpoint
 * re-verifies the token's signature server-side (see
 * apps/bff-customer/src/auth/jwt-auth.guard.ts). This function existing
 * client-side is not a security boundary; it's a convenience.
 */
export function decodeJwtPayload<T>(token: string): T | null {
  try {
    const payload = token.split('.')[1];
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}
