import { Component, inject, OnInit, signal } from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { CasesService } from './cases.service';
import { sampleCustomers, sampleEmployees, type CustomerCase } from '@wgb/sample-data';

interface CaseRow extends CustomerCase {
  customerName: string;
  employeeName: string;
}

@Component({
  selector: 'wgb-cases-list',
  standalone: true,
  imports: [DatePipe, TitleCasePipe],
  templateUrl: './cases-list.component.html',
  styleUrl: './cases-list.component.scss',
})
export class CasesListComponent implements OnInit {
  private readonly casesService = inject(CasesService);

  protected readonly rows = signal<CaseRow[]>([]);
  protected readonly isLoading = signal(true);

  ngOnInit(): void {
    this.casesService.getOpenCases().subscribe((cases) => {
      this.rows.set(cases.map((c) => this.toRow(c)));
      this.isLoading.set(false);
    });
  }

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
