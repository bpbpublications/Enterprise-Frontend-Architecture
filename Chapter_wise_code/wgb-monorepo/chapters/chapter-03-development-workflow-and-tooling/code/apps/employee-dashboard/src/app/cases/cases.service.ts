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
}
