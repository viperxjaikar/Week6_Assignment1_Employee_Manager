import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStateService } from '../state/auth-state.service';

/**
 * Auth Guard — protects routes that require authentication.
 * Redirects to /login if user is not authenticated.
 *
 * @author Gonuguntala Jaikar Ramu
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authState = inject(AuthStateService);
  const router = inject(Router);

  if (authState.isAuthenticated()) {
    return true;
  }

  // Not authenticated — redirect to login
  router.navigate(['/login']);
  return false;
};
