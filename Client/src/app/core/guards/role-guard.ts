import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { map, catchError, of } from 'rxjs';

import { Auth } from '../services/auth';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);

  const allowedRoles: string[] = route.data['roles'] || [];

  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/login']);
  }

  return authService.getMe().pipe(
    map((response) => {
      if (allowedRoles.includes(response.data.role)) {
        return true;
      }

      return router.createUrlTree(['/articles']);
    }),

    catchError((error) => {
      if (error.status === 401) {
        authService.logout();

        return of(router.createUrlTree(['/login']));
      }

      return of(router.createUrlTree(['/articles']));
    }),
  );
};
