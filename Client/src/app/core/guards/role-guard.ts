import { inject } from '@angular/core';

import { CanActivateFn, Router } from '@angular/router';

import { HttpErrorResponse } from '@angular/common/http';

import { map, catchError, of } from 'rxjs';

import { Auth } from '../services/auth';

export const roleGuard: CanActivateFn = () => {
  const authService = inject(Auth);
  const router = inject(Router);

  const token = authService.getToken();

  if (!token) {
    return true;
  }

  return authService.getMe().pipe(
    map((response) => {
      const user = response.data;

      if (user.role === 'author') {
        return router.createUrlTree(['/author/dashboard']);
      }

      return router.createUrlTree(['/articles']);
    }),

    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout();
        return of(true);
      }

      return of(false);
    }),
  );
};
