import { inject } from '@angular/core';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { AuthService } from '../../auth/services/auth-service';
import { environment } from '../../../environment/environment.dev';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const api = environment.apiUrl;
  if (!request.url.startsWith(api + '/') || request.url.startsWith(api + '/auth/')) {
    return next(request);
  }

  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.getToken();
  const outgoing = token
    ? request.clone({ setHeaders: { Authorization: 'Bearer ' + token } })
    : request;

  return next(outgoing).pipe(
    tap({
      error: (error: HttpErrorResponse) => {
        if (error.status === 401 && auth.getToken() === token) {
          auth.logout();
          void router.navigate(['/auth/login'], { queryParams: { returnUrl: router.url } });
        }
      },
    }),
  );
};
