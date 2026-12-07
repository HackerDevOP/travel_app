import { IAuthReq, IAuthRes } from './../../../shared/models/AuthModel';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { inject } from '@angular/core';
import { AuthService } from '../Auth/auth-service';
import { Router } from '@angular/router';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { catchError, of, pipe, switchMap, tap } from 'rxjs';
import { RemoveStorage, SetStorage } from '../../../shared/helper/Storage';
import { app_keys } from '../../../shared/directives/api_const';
import { JwtDecoder } from '../../../shared/helper/jwt-decoder';
import { HttpErrorResponse } from '@angular/common/http';
import { ToastService } from '../toast/toaster-service';

export interface IAuthStore {
  user: IAuthRes | null;
  isLoading: boolean;
  error: string | null;
}

export const initAuth: IAuthStore = {
  user: null,
  isLoading: false,
  error: null,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(initAuth),
  withComputed(({ user }) => ({
    isAuthenticated: () => !user(),
  })),
  withMethods(
    (
      store,
      authService = inject(AuthService),
      toast = inject(ToastService),
      router = inject(Router),
    ) => ({
      login: rxMethod<IAuthReq>(
        pipe(
          tap(() => patchState(store, { isLoading: true, error: null })),
          switchMap((creds) =>
            authService.login(creds).pipe(
              tap((res: IAuthRes) => {
                const userInfo = JwtDecoder(res.Result);
                SetStorage(app_keys.JWT, res);
                if (userInfo != null) {
                  SetStorage(app_keys.USER, userInfo);
                }

                patchState(store, { user: res, isLoading: false, error: null });
                toast.success(res.Message);
                authService.setUser(userInfo);
                router.navigate(['landing-page']);
              }),
              catchError((err: HttpErrorResponse) => {
                patchState(store, { isLoading: false, error: err.message });
                toast.error(err.message);
                return of(null);
              }),
            ),
          ),
        ),
      ),
      logoff() {
        RemoveStorage(app_keys.USER);
        RemoveStorage(app_keys.JWT);
        authService.setUser(null);
        patchState(store, initAuth);
        router.navigate(['/login']);
      },
    }),
  ),
);
