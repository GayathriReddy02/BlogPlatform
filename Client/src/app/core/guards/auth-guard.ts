import { inject } from '@angular/core';

import { CanActivateFn, Router } from '@angular/router';

import { HttpErrorResponse } from '@angular/common/http';

import { map, catchError, of } from 'rxjs';

import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route) => {
  const authService = inject(Auth);
  const router = inject(Router);

  const token = authService.getToken();

  if (!token) {
    return router.createUrlTree(['/login']);
  }

  return authService.getMe().pipe(
    map((response) => {
      const user = response.data;

      const allowedRoles = route.data['roles'] as string[] | undefined;

      if (allowedRoles?.length && !allowedRoles.includes(user.role)) {
        return router.createUrlTree([user.role === 'author' ? '/author/dashboard' : '/articles']);
      }

      return true;
    }),

    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout();

        return of(router.createUrlTree(['/login']));
      }

      if (error.status === 403) {
        return of(router.createUrlTree(['/forbidden']));
      }

      return of(false);
    }),
  );
};
