import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { GetStorage, RemoveStorage } from '../../shared/helper/Storage';
import { app_keys } from '../../shared/directives/api_const';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const jwt = GetStorage(app_keys.JWT);
  const router = inject(Router);

  const isAuthEndpoint = req.url.includes('/login') || req.url.includes('/register');

  const authReq =
    jwt && !isAuthEndpoint
      ? req.clone({
          setHeaders: {
            Authorization: `Bearer ${jwt}`,
          },
        })
      : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401 && !isAuthEndpoint) {
        RemoveStorage(app_keys.USER);
        router.navigate(['/login']);
      }
      return throwError(() => err);
    }),
  );
};
