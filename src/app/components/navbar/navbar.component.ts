import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthStateService } from '../../state/auth-state.service';
import { AuthService } from '../../services/auth.service';

/** @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="brand"><h2>🏢 Employee Manager</h2></div>
      <ul class="nav-links" *ngIf="authState.isLoggedIn$ | async">
        <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
        <li><a routerLink="/employees" routerLinkActive="active">Employees</a></li>
        <li><a routerLink="/employees/add" routerLinkActive="active">Add Employee</a></li>
      </ul>
      <div class="auth-section">
        <ng-container *ngIf="authState.currentUser$ | async as user">
          <span class="user-info">{{ user.name }} ({{ user.role }})</span>
          <button (click)="onLogout()" class="btn-logout">Logout</button>
        </ng-container>
        <ng-container *ngIf="!(authState.isLoggedIn$ | async)">
          <a routerLink="/login" class="btn-login">Login</a>
        </ng-container>
      </div>
    </nav>
  `,
  styles: [`
    .navbar { background: #1a1a2e; color: white; padding: 15px 30px; display: flex; justify-content: space-between; align-items: center; }
    .brand h2 { margin: 0; font-size: 1.3rem; }
    .nav-links { list-style: none; display: flex; gap: 15px; margin: 0; padding: 0; }
    .nav-links a { color: #aaa; text-decoration: none; padding: 8px 16px; border-radius: 5px; transition: 0.3s; }
    .nav-links a:hover, .nav-links a.active { background: #e94560; color: white; }
    .auth-section { display: flex; align-items: center; gap: 15px; }
    .user-info { color: #aaa; font-size: 0.9rem; }
    .btn-logout { padding: 6px 16px; background: #e74c3c; color: white; border: none; border-radius: 5px; cursor: pointer; }
    .btn-login { padding: 6px 16px; background: #27ae60; color: white; text-decoration: none; border-radius: 5px; }
  `]
})
export class NavbarComponent {
  constructor(public authState: AuthStateService, private authService: AuthService, private router: Router) {}

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
