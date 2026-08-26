import { Component } from '@angular/core';

@Component({
  selector: 'wgb-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
  protected readonly heading = 'Employee Dashboard';
}
