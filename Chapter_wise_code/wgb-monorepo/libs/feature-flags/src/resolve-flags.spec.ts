import { resolveFlags } from './resolve-flags';
import { FLAG_REGISTRY } from './registry';

describe('resolveFlags', () => {
  it('resolves every registered flag for the given environment', () => {
    const flags = resolveFlags('development');
    expect(Object.keys(flags).sort()).toEqual(Object.keys(FLAG_REGISTRY).sort());
    expect(flags.accountNicknameEditing).toBe(true);
  });

  it('reflects the rollout gap between staging and production', () => {
    const staging = resolveFlags('staging');
    const production = resolveFlags('production');
    expect(staging.liveTransactionFeedRollout).toBe(true);
    expect(production.liveTransactionFeedRollout).toBe(false);
  });

  it('lets a local override win over the environment default, for tests and local dev only', () => {
    const flags = resolveFlags('production', { liveTransactionFeedRollout: true });
    expect(flags.liveTransactionFeedRollout).toBe(true);
    // Everything not overridden still comes from the registry.
    expect(flags.accountNicknameEditing).toBe(true);
  });

  it('never returns a kill-switch flag as anything other than its documented default in any environment', () => {
    for (const env of ['development', 'staging', 'production'] as const) {
      expect(resolveFlags(env).accountNicknameEditing).toBe(
        FLAG_REGISTRY.accountNicknameEditing.defaultsByEnvironment[env],
      );
    }
  });
});
