import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideFeatureFlags } from '@wgb/feature-flags/angular';
import { resolveFlags } from '@wgb/feature-flags';
import { CasesListComponent } from './cases-list.component';

/**
 * Chapter 10: proves the `caseAssigneeColumn` rollout flag actually
 * controls what `CasesListComponent` exposes to its template - the same
 * unit-test-the-gate discipline as customer-portal's accounts.slice.spec.ts
 * for `accountNicknameEditing`.
 */
describe('CasesListComponent', () => {
  async function createComponent(overrides: Parameters<typeof resolveFlags>[1] = {}) {
    await TestBed.configureTestingModule({
      imports: [CasesListComponent],
      providers: [provideHttpClient(), provideFeatureFlags(resolveFlags('development', overrides))],
    }).compileComponents();

    const fixture = TestBed.createComponent(CasesListComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('exposes the assignee column when the flag resolves true', async () => {
    const fixture = await createComponent({ caseAssigneeColumn: true });
    const component = fixture.componentInstance as unknown as { isAssigneeColumnEnabled: boolean };
    expect(component.isAssigneeColumnEnabled).toBe(true);
  });

  it('hides the assignee column when the flag resolves false', async () => {
    const fixture = await createComponent({ caseAssigneeColumn: false });
    const component = fixture.componentInstance as unknown as { isAssigneeColumnEnabled: boolean };
    expect(component.isAssigneeColumnEnabled).toBe(false);
  });
});
