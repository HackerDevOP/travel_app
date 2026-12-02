import { CanActivateFn, Router } from '@angular/router';
import { GetStorage } from '../../shared/helper/Storage';
import { app_keys } from '../../shared/directives/api_const';
import { inject } from '@angular/core';

export const authGuardGuard: CanActivateFn = (route, state) => {
  const user = GetStorage(app_keys.USER);
  const router = inject(Router);

  if (user) {
    return true;
  }
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};
