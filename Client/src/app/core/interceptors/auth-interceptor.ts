import { inject } from '@angular/core';

import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';

import { Router } from '@angular/router';

import { catchError, throwError } from 'rxjs';

import { Auth } from '../services/auth';

import { Notification } from '../services/notification';

import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);

  const router = inject(Router);

  const notification = inject(Notification);

  const token = authService.getToken();

  const apiUrl = environment.apiUrl.replace(/\/$/, '');

  const requestUrl = req.url.split('?')[0];

  const isApiRequest = requestUrl.startsWith(`${apiUrl}/`);

  const isPublicAuthRequest =
    requestUrl === `${apiUrl}/auth/login` || requestUrl === `${apiUrl}/auth/register`;

  const isMeRequest = requestUrl === `${apiUrl}/auth/me`;

  if (token && isApiRequest && !isPublicAuthRequest) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (
        error.status === 401 &&
        isApiRequest &&
        !isPublicAuthRequest &&
        !isMeRequest &&
        authService.getToken()
      ) {
        authService.logout();

        router.navigate(['/login']);
      }

      return throwError(() => error);
    }),
  );
};
