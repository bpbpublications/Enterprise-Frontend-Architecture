/**
 * Chapter 10 / docs/deployment-standards.md §2: WGB runs three environment
 * tiers, each with its own config rather than a forked code path.
 */
export type WgbEnvironment = 'development' | 'staging' | 'production';

/**
 * Chapter 10's rule, made structural rather than just documented: "every
 * flag has an owner, a default (safe) state, a target rollout, and a
 * removal date. Flags without a removal plan are tech debt."
 *
 * The one deliberate exception is `kind: 'kill-switch'` - an operational
 * on/off control WGB intends to keep indefinitely (e.g. "can customers
 * edit account nicknames right now"), as opposed to `kind: 'rollout'`,
 * which is a temporary flag gating a feature's gradual release and is
 * expected to be deleted once `removalDate` passes and the feature is GA
 * everywhere. Both kinds still require an owner and a documented default.
 */
export interface FeatureFlagDefinition {
  key: string;
  description: string;
  owner: string;
  kind: 'rollout' | 'kill-switch';
  /**
   * Free-text note on the intended production rollout target, e.g.
   * "5% of EU customers, expanding weekly." This registry enforces
   * per-environment on/off (see `defaultsByEnvironment`); percentage-based
   * user bucketing is intentionally not implemented here - see this
   * chapter's README for why, and what a real implementation would add.
   */
  rolloutNotes: string;
  /** ISO date. Required for `kind: 'rollout'`, must be `null` for `kind: 'kill-switch'`. */
  removalDate: string | null;
  defaultsByEnvironment: Record<WgbEnvironment, boolean>;
}
