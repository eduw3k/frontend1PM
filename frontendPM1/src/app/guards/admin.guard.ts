import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const token = sessionStorage.getItem('studium_token');

  if (!token) {
    return router.createUrlTree(['/login']);
  }

  try {
    // A role vem na segunda parte do JWT junto com a expiração
    const payload = token.split('.')[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');
    const { role } = JSON.parse(atob(payload));

    if (role === 'ROLE_ADMIN') {
      return true;
    }

    return router.createUrlTree(['/produtos']);
  } catch {
    return router.createUrlTree(['/login']);
  }
};