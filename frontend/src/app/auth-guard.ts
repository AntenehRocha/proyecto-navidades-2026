import { CanActivateFn } from '@angular/router';
import { auth } from './auth-client';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = async (route, state) => {
  const router = inject(Router);

  const { data, error } = await auth.getSession();

  if (error || !data) {
    return router.createUrlTree(['/login']);
  }
  return true;
};
