// Staging/UAT (Chapter 10 / docs/deployment-standards.md §2): mirrors
// production - real bff-employee, real data shapes - but its own API host
// and flag defaults, so QA and branch-staff feedback on a rollout (like
// `caseAssigneeColumn` below) happens before it ever reaches production.
export const environment = {
  name: 'staging' as const,
  production: false,
  useMocks: false,
  apiBaseUrl: 'https://bff-employee.staging.wgb.internal/api',
};
