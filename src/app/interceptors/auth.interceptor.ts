import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthStateService } from '../state/auth-state.service';

/**
 * Auth Interceptor — automatically attaches JWT token to every HTTP request.
 * Functional interceptor (Angular 17 style).
 *
 * How it works:
 * 1. Intercepts every outgoing HTTP request
 * 2. Reads token from AuthStateService
 * 3. Clones the request and adds Authorization header
 * 4. Forwards the modified request
 *
 * @author Gonuguntala Jaikar Ramu
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authState = inject(AuthStateService);
  const token = authState.getToken();

  // If token exists, clone request and add Authorization header
  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(clonedRequest);
  }

  // No token — forward original request
  return next(req);
};
