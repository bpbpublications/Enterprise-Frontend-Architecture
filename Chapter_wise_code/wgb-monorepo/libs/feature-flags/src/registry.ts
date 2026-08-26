import type { FeatureFlagDefinition } from './types';

/**
 * The single source of truth for every flag WGB defines, shared by
 * `customer-portal` and `employee-dashboard` alike - one registry, two
 * framework bindings (`./react`, `./angular`). In a production system this
 * list would be the local fallback for a real flag service (LaunchDarkly,
 * Unleash, a homegrown admin panel); WGB's demo has no such service, so
 * this file *is* the flag service, resolved per environment at build/boot
 * time rather than fetched at runtime.
 */
export const FLAG_REGISTRY = {
  /**
   * Chapter 9's capstone feature, gated as a kill switch: if renaming ever
   * misbehaves in production, ops can turn editing off instantly without a
   * rollback - the exact scenario docs/deployment-standards.md §6
   * describes as "the entire point of using flags for risk mitigation."
   * The read path (seeing your nickname) is never gated, only the ability
   * to edit it.
   */
  accountNicknameEditing: {
    key: 'accountNicknameEditing',
    description: 'Allow customers to rename an account nickname from the dashboard.',
    owner: 'Customer Portal squad',
    kind: 'kill-switch',
    rolloutNotes: 'Always on unless ops disables it - not a gradual rollout.',
    removalDate: null,
    defaultsByEnvironment: { development: true, staging: true, production: true },
  },

  /**
   * The live WebSocket transaction feed (Chapter 7) is real, but WGB
   * chooses to roll it out gradually in production rather than flip it on
   * for every customer at once - a textbook "deploying code and releasing
   * a feature are different events" case per Chapter 9/10.
   */
  liveTransactionFeedRollout: {
    key: 'liveTransactionFeedRollout',
    description: 'Show the live-updating "Live feed" transaction card on the dashboard.',
    owner: 'Payments Platform squad',
    kind: 'rollout',
    rolloutNotes: '5% of EU customers at launch, expanding weekly pending latency/error review.',
    removalDate: '2026-10-15',
    defaultsByEnvironment: { development: true, staging: true, production: false },
  },

  /**
   * Employee Dashboard: lets a case worker see who a case is currently
   * assigned to directly in the queue table, ahead of a wider case-
   * ownership UI overhaul. Rolled out to internal environments first so
   * branch staff can give feedback before it reaches every teller.
   */
  caseAssigneeColumn: {
    key: 'caseAssigneeColumn',
    description: 'Show the "Assigned to" column in the customer cases table.',
    owner: 'Employee Experience squad',
    kind: 'rollout',
    rolloutNotes: 'Dev/staging now; production rollout pending branch-staff feedback.',
    removalDate: '2026-11-01',
    defaultsByEnvironment: { development: true, staging: true, production: false },
  },
} as const satisfies Record<string, FeatureFlagDefinition>;

export type FlagKey = keyof typeof FLAG_REGISTRY;
