import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';

import { catchError, throwError } from 'rxjs';

import { Auth } from '../services/auth';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(Auth);
  const router = inject(Router);

  const token = authService.getToken();

  const isBackendRequest =
    req.url.startsWith(`${environment.apiUrl}/`);

  if (!isBackendRequest) {
    return next(req);
  }

  const isPublicRequest =
    req.url === `${environment.apiUrl}/auth/login` ||
    req.url === `${environment.apiUrl}/auth/register`;

  if (token && !isPublicRequest) {

    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

  }

  return next(req).pipe(

    catchError(error => {

      if (error.status === 401 && !isPublicRequest) {

        authService.logout();

        router.navigate(['/login']);

      }

      return throwError(() => error);

    })

  );

};