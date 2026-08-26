import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './auth-provider';
import type { WgbRole } from './session.types';

export interface ProtectedRouteProps {
  /** If provided, the signed-in user must have at least one of these roles. */
  role?: WgbRole;
  children: ReactNode;
}

/**
 * Chapter 8's React RBAC pattern, close to verbatim:
 *   const ProtectedRoute = ({ role, children }) => {
 *     const user = useUser();
 *     return user.role === role ? children : <Navigate to="/unauthorized" />;
 *   };
 * Adapted for a `roles: string[]` claim (WGB users can hold more than one
 * role) and this app's real `useAuth()` rather than the book's illustrative
 * `useUser()`. Route guards are UX, not the security boundary - every
 * endpoint behind this route is *also* protected server-side by
 * JwtAuthGuard/RolesGuard, which is what actually stops a determined user
 * from bypassing the UI (Chapter 8: "routing-level protection ... URL
 * manipulation, bookmarking, or cross-session deep linking").
 */
export function ProtectedRoute({ role, children }: ProtectedRouteProps) {
  const { status, session } = useAuth();

  if (status === 'authenticating') {
    return <p>Checking your session…</p>;
  }
  if (status !== 'authenticated' || !session) {
    return <Navigate to="/login" replace />;
  }
  if (role && !session.user.roles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}
