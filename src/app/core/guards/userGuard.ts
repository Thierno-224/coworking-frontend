import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../auth/services/auth-service';

export const UserGuard: CanActivateFn = (_, state) =>
  !!inject(AuthService).getToken() ||
  inject(Router).createUrlTree(['/auth/login'], { queryParams: { returnUrl: state.url } });
