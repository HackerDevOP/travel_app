import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { AuthService } from './auth-service';
import { IJWTResponse } from '../../../shared/helper/jwt-decoder';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient()],
    });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should emit the current user to subscribers', () => {
    const user: IJWTResponse = {
      nameid: '1',
      unique_name: 'Travel Admin',
      role: 'Admin',
      IsActive: 'true',
      nbf: 0,
      exp: 1,
      iat: 0,
      iss: 'travel-app',
      aud: 'travel-app',
    };
    let emittedUser: IJWTResponse | null = null;
    service.user$.subscribe((currentUser) => (emittedUser = currentUser));

    service.setUser(user);

    expect(emittedUser).toEqual(user);
  });
});
