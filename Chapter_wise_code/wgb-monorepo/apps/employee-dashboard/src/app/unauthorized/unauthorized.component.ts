import { Component } from '@angular/core';

@Component({
  selector: 'wgb-unauthorized',
  standalone: true,
  template: `
    <div style="max-width: 480px; margin: 64px auto; text-align: center;">
      <h1>Access denied</h1>
      <p>Your role doesn't have permission to view that page.</p>
    </div>
  `,
})
export class UnauthorizedComponent {}
