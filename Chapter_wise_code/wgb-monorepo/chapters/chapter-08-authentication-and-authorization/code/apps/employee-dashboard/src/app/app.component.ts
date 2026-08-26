import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '@wgb/auth-angular';

@Component({
  selector: 'wgb-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  // A plain writable signal is enough for local UI state like this; RxJS
  // is reserved for genuinely asynchronous/streaming concerns (Chapter 5's
  // "Reactive programming with RxJS" section makes this distinction).
  protected readonly isNavCollapsed = signal(false);

  protected readonly auth = inject(AuthService);

  protected toggleNav(): void {
    this.isNavCollapsed.update((collapsed) => !collapsed);
  }

  protected signOut(): void {
    void this.auth.logout();
  }
}
