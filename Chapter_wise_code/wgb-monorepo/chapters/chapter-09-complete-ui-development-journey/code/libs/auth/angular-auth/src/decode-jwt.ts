/** Same "display only, never trusted for authorization" decoder as @wgb/auth-react. */
export function decodeJwtPayload<T>(token: string): T | null {
  try {
    const payload = token.split('.')[1];
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}
