import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../auth/services/auth-service';

export const AdminGuards: CanActivateFn = () => {
  const auth = inject(AuthService);
  return (!!auth.getToken() && auth.isAdmin()) || inject(Router).createUrlTree(['/rooms']);
};
