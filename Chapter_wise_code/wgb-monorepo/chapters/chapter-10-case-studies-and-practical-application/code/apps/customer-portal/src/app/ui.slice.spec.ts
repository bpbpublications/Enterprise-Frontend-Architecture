import { uiReducer, toggleNav, setRegion } from './ui.slice';

describe('ui.slice', () => {
  it('toggles nav collapsed state', () => {
    const initial = uiReducer(undefined, { type: '@@INIT' });
    const next = uiReducer(initial, toggleNav());

    expect(initial.isNavCollapsed).toBe(false);
    expect(next.isNavCollapsed).toBe(true);
  });

  it('updates the active region', () => {
    const initial = uiReducer(undefined, { type: '@@INIT' });
    const next = uiReducer(initial, setRegion('eu'));

    expect(next.region).toBe('eu');
  });
});
