import { Component, type ErrorInfo, type ReactNode } from 'react';

interface RemoteBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface RemoteBoundaryState {
  hasError: boolean;
}

/**
 * A federated remote is, architecturally, a network dependency someone
 * else deploys on their own schedule. If mf-notifications is down, mid-
 * deploy, or simply hasn't shipped this component yet, customer-portal
 * should degrade quietly rather than crash - this is the boundary that
 * makes that true. Every federated import in this app should be wrapped
 * in one of these, not just this specific NotificationsBell case.
 */
export class RemoteBoundary extends Component<RemoteBoundaryProps, RemoteBoundaryState> {
  state: RemoteBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RemoteBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // In production this reports to Sentry (docs/deployment-standards.md)
    // rather than just logging.
    console.error('[RemoteBoundary] federated module failed to load', error, info.componentStack);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
