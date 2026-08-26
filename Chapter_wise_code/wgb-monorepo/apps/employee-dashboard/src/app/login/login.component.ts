import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@wgb/auth-angular';

/**
 * Same honest simplification as customer-portal's LoginPage: a same-origin
 * form standing in for Azure AD SSO redirect, matching the book's note
 * that "WGB used enterprise-grade SSO via Azure AD to integrate internal
 * tools securely... utilizing PKCE-enabled OIDC flows even for internal
 * SPAs." Everything past this screen (token issuance, rotation, reuse
 * detection, RBAC) is real.
 *
 * Try a seeded display name from libs/sample-data/src/data/employees.json,
 * e.g. "Rachel Kim" - any password is accepted.
 */
@Component({
  selector: 'wgb-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly name = signal('');
  protected readonly password = signal('');
  protected readonly isSubmitting = signal(false);
  protected readonly error = signal<string | null>(null);

  protected async submit(): Promise<void> {
    this.error.set(null);
    this.isSubmitting.set(true);
    try {
      await this.authService.login(this.name());
      if (this.authService.status() === 'authenticated') {
        await this.router.navigate(['/']);
      } else {
        this.error.set('No employee found with that name.');
      }
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
