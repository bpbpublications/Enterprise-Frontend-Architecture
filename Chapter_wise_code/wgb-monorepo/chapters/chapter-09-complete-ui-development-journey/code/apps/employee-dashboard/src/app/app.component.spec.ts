import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideWgbAuth } from '@wgb/auth-angular';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        // Mock mode in the test harness too - no real BFF to talk to here,
        // same reasoning as apps/employee-dashboard/src/app/app.config.ts.
        provideWgbAuth({
          apiBaseUrl: 'http://localhost:3334/api',
          mockUser: {
            id: 'emp_test',
            displayName: 'Test Employee',
            email: '',
            roles: ['teller'],
          },
        }),
      ],
    }).compileComponents();
  });

  it('creates the shell', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('toggles the nav collapsed state', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const component = fixture.componentInstance as unknown as {
      isNavCollapsed: () => boolean;
      toggleNav: () => void;
    };

    expect(component.isNavCollapsed()).toBe(false);
    component.toggleNav();
    expect(component.isNavCollapsed()).toBe(true);
  });
});
