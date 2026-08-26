import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { sampleCases, type CustomerCase } from '@wgb/sample-data';
import { environment } from '../../environments/environment';

/**
 * Same mock/real split as customer-portal's accounts.api.ts, expressed the
 * Angular way: an injectable service returning an Observable instead of a
 * function returning a Promise. `environment.useMocks` is the single
 * switch - Chapter 7 flips it once the employee-facing BFF exists.
 */
@Injectable({ providedIn: 'root' })
export class CasesService {
  private readonly http = inject(HttpClient);

  getOpenCases(): Observable<CustomerCase[]> {
    if (environment.useMocks) {
      const openAndPending = sampleCases.filter((c) => c.status !== 'resolved');
      return of(openAndPending).pipe(delay(200));
    }

    return this.http.get<CustomerCase[]>(`${environment.apiBaseUrl}/cases?status=open,pending`);
  }

  /**
   * A real search endpoint, called through the same debounce/switchMap
   * pipeline as the mock path - see cases-list.component.ts. Even though
   * today's mock latency is fake, the *shape* of this call (one in-flight
   * request per keystroke burst, previous ones cancelled) is exactly what
   * a real network search needs, which is the point of building it this
   * way from the start rather than "for now, just filter an array."
   */
  search(term: string): Observable<CustomerCase[]> {
    if (environment.useMocks) {
      const normalized = term.trim().toLowerCase();
      const results = normalized
        ? sampleCases.filter((c) => c.subject.toLowerCase().includes(normalized))
        : sampleCases;
      return of(results).pipe(delay(150));
    }

    return this.http.get<CustomerCase[]>(
      `${environment.apiBaseUrl}/cases/search?q=${encodeURIComponent(term)}`,
    );
  }
}
