import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/** Si ya hay sesión, no tiene sentido ver el login: se redirige al perfil. */
export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLogged() ? router.createUrlTree(['/tabs/profile']) : true;
};
