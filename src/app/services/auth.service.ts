import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/app.models';
import { AuthStateService } from '../state/auth-state.service';

/**
 * Auth Service — consumes REST API for authentication.
 * Uses HttpClient to call backend endpoints.
 *
 * @author Gonuguntala Jaikar Ramu
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8081/api/auth';

  constructor(private http: HttpClient, private authState: AuthStateService) {}

  /**
   * POST /api/auth/register
   */
  register(request: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, request).pipe(
      tap(response => {
        this.authState.setAuthData(response.token, response.email, response.role, request.name);
      })
    );
  }

  /**
   * POST /api/auth/login
   */
  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, request).pipe(
      tap(response => {
        this.authState.setAuthData(response.token, response.email, response.role);
      })
    );
  }

  /**
   * Logout — clears state.
   */
  logout(): void {
    this.authState.logout();
  }
}
