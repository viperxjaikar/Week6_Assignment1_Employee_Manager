import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/app.models';

/**
 * Application State Management for authentication.
 * Uses BehaviorSubject to share auth state across components.
 * Persists token in localStorage.
 *
 * @author Gonuguntala Jaikar Ramu
 */
@Injectable({
  providedIn: 'root'
})
export class AuthStateService {

  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  private currentUserSubject = new BehaviorSubject<User | null>(this.getSavedUser());

  isLoggedIn$ = this.isLoggedInSubject.asObservable();
  currentUser$ = this.currentUserSubject.asObservable();

  /**
   * Save auth data after login/register.
   */
  setAuthData(token: string, email: string, role: string, name?: string): void {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_email', email);
    localStorage.setItem('auth_role', role);
    if (name) localStorage.setItem('auth_name', name);

    const user: User = { name: name || email, email, role };
    this.isLoggedInSubject.next(true);
    this.currentUserSubject.next(user);
  }

  /**
   * Clear auth data on logout.
   */
  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_email');
    localStorage.removeItem('auth_role');
    localStorage.removeItem('auth_name');
    this.isLoggedInSubject.next(false);
    this.currentUserSubject.next(null);
  }

  /**
   * Get stored JWT token.
   */
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  /**
   * Get stored user role.
   */
  getRole(): string | null {
    return localStorage.getItem('auth_role');
  }

  /**
   * Check if user is authenticated.
   */
  isAuthenticated(): boolean {
    return this.hasToken();
  }

  /**
   * Check if user has admin role.
   */
  isAdmin(): boolean {
    const role = this.getRole();
    return role === 'ROLE_ADMIN' || role === 'ADMIN';
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  private getSavedUser(): User | null {
    const email = localStorage.getItem('auth_email');
    if (!email) return null;
    return {
      name: localStorage.getItem('auth_name') || email,
      email,
      role: localStorage.getItem('auth_role') || 'USER'
    };
  }
}
