import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, startWith, switchMap } from 'rxjs/operators';
import { FeatureFlagsService } from '@wgb/feature-flags/angular';
import { CasesService } from './cases.service';
import { sampleCustomers, sampleEmployees, type CustomerCase } from '@wgb/sample-data';

interface CaseRow extends CustomerCase {
  customerName: string;
  employeeName: string;
}

/**
 * This is the chapter's canonical "where RxJS earns its keep" example -
 * search-as-you-type is a genuinely asynchronous, cancellable stream of
 * events, exactly the case Chapter 5 argues RxJS is for. Contrast with
 * `AppComponent.isNavCollapsed`, a plain signal, because toggling a
 * boolean is not a stream of anything.
 *
 * The RxJS pipeline (debounce → dedupe → switchMap → cancel stale
 * requests) is converted to a signal at the very end with `toSignal`, so
 * the template only ever deals with signals, never subscriptions to
 * manage or unsubscribe from.
 */
@Component({
  selector: 'wgb-cases-list',
  standalone: true,
  imports: [DatePipe, TitleCasePipe, ReactiveFormsModule],
  templateUrl: './cases-list.component.html',
  styleUrl: './cases-list.component.scss',
})
export class CasesListComponent {
  private readonly casesService = inject(CasesService);
  private readonly featureFlags = inject(FeatureFlagsService);

  // Chapter 10: gated rollout - on in dev/staging while branch staff give
  // feedback, off in production until the wider case-ownership UI is
  // ready. See libs/feature-flags/src/registry.ts's `caseAssigneeColumn`.
  protected readonly isAssigneeColumnEnabled = this.featureFlags.isEnabled('caseAssigneeColumn');

  protected readonly searchControl = new FormControl('', { nonNullable: true });

  private readonly searchResults = toSignal(
    this.searchControl.valueChanges.pipe(
      // Fire once with '' on init - otherwise the list stays empty until
      // the case worker types something, which is a worse first
      // impression than "showing everything, unfiltered."
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term) => this.casesService.search(term)),
    ),
    { initialValue: null },
  );

  protected readonly isLoading = computed(() => this.searchResults() === null);

  protected readonly rows = computed<CaseRow[]>(() => {
    const results = this.searchResults();
    if (!results) return [];
    return results.filter((c) => c.status !== 'resolved').map((c) => this.toRow(c));
  });

  private toRow(customerCase: CustomerCase): CaseRow {
    const customer = sampleCustomers.find((c) => c.id === customerCase.customerId);
    const employee = sampleEmployees.find((e) => e.id === customerCase.assignedEmployeeId);

    return {
      ...customerCase,
      customerName: customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown customer',
      employeeName: employee?.displayName ?? 'Unassigned',
    };
  }
}
