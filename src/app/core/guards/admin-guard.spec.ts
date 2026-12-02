import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { adminGuard } from './admin-guard';
import { app_keys } from '../../shared/directives/api_const';

describe('adminGuard', () => {
  const executeGuard = () =>
    TestBed.runInInjectionContext(() =>
      adminGuard({} as ActivatedRouteSnapshot, { url: '/admin-panel' } as RouterStateSnapshot),
    );

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
    localStorage.removeItem(app_keys.USER);
  });

  it('allows an admin', () => {
    localStorage.setItem(app_keys.USER, JSON.stringify({ role: 'Admin' }));

    const result = executeGuard();

    expect(result).toBe(true);
  });

  it('redirects a customer to the landing page', () => {
    localStorage.setItem(app_keys.USER, JSON.stringify({ role: 'Customer' }));

    const result = executeGuard();

    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/landing-page');
  });

  it('redirects users without an admin role to the landing page', () => {
    const result = executeGuard();

    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/landing-page');
  });
});
