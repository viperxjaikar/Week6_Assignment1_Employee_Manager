import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthStateService } from '../state/auth-state.service';

/**
 * Error Interceptor — catches HTTP errors globally.
 * - 401 Unauthorized → logout and redirect to login
 * - 403 Forbidden → redirect to dashboard with alert
 * - Other errors → pass through
 *
 * @author Gonuguntala Jaikar Ramu
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authState = inject(AuthStateService);

  return next(req).pipe(
    catchError(error => {
      if (error.status === 401) {
        // Token expired or invalid — logout
        authState.logout();
        router.navigate(['/login']);
      } else if (error.status === 403) {
        // Forbidden — no permission
        alert('Access Denied! You do not have permission.');
        router.navigate(['/dashboard']);
      }

      const errorMessage = error.error?.message || error.message || 'An error occurred';
      return throwError(() => new Error(errorMessage));
    })
  );
};
