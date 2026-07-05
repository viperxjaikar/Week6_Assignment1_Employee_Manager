import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthStateService } from '../state/auth-state.service';

/**
 * Admin Guard — protects admin-only routes.
 * Redirects to /dashboard if user is not an admin.
 *
 * @author Gonuguntala Jaikar Ramu
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const authState = inject(AuthStateService);
  const router = inject(Router);

  if (authState.isAuthenticated() && authState.isAdmin()) {
    return true;
  }

  // Not admin — redirect to dashboard
  alert('Admin access required!');
  router.navigate(['/dashboard']);
  return false;
};
