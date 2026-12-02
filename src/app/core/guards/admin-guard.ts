import { CanActivateFn, Router } from '@angular/router';
import { app_keys } from '../../shared/directives/api_const';
import { inject } from '@angular/core';
import { GetStorage } from '../../shared/helper/Storage';
import { IJWTResponse } from '../../shared/helper/jwt-decoder';

export const adminGuard: CanActivateFn = () => {
  const user = GetStorage<IJWTResponse>(app_keys.USER);
  const router = inject(Router);

  if (user?.role === 'Admin' || user?.role === 'Partner') {
    return true;
  }

  return router.createUrlTree(['/landing-page']);
};
