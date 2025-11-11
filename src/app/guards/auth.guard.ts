import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Si el usuario está logueado (el signal no es null/undefined)
  if (authService.currentUser()) {
    return true;
  }

  // Si no está logueado, redirige al login
  // Pasamos la URL a la que intentaba acceder como parámetro
  return router.createUrlTree(['/login'], { queryParams: { redirectUrl: state.url } });
};
