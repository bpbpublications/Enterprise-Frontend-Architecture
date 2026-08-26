import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])],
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
