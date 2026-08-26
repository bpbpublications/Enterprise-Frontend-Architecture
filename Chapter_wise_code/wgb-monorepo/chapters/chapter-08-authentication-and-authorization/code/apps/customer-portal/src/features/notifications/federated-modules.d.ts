// Ambient module declaration for the federated remote. There is no build
// step that can generate real types for a module fetched at runtime from a
// separately-deployed app - this is a manually maintained contract between
// customer-portal and mf-notifications. If mf-notifications changes
// NotificationsBell's props, this is the file a PR review should catch it
// against (see Chapter 5's README for the tradeoff this implies).
declare module 'mfNotifications/NotificationsBell' {
  export interface NotificationItem {
    id: string;
    message: string;
  }

  export interface NotificationsBellProps {
    items: NotificationItem[];
  }

  const NotificationsBell: (props: NotificationsBellProps) => JSX.Element;
  export default NotificationsBell;
}
