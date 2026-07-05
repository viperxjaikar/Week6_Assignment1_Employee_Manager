import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthStateService } from '../../state/auth-state.service';

/** @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard">
      <h2>Welcome, {{ (authState.currentUser$ | async)?.name }}!</h2>
      <p>Role: <strong>{{ (authState.currentUser$ | async)?.role }}</strong></p>
      <div class="actions">
        <a routerLink="/employees" class="btn">View Employees</a>
        <a routerLink="/employees/add" class="btn btn-add">Add Employee</a>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 40px; text-align: center; }
    .dashboard h2 { font-size: 1.8rem; color: #1a1a2e; }
    .dashboard p { color: #666; margin: 10px 0 30px; }
    .actions { display: flex; gap: 15px; justify-content: center; }
    .btn { padding: 12px 30px; background: #1a1a2e; color: white; text-decoration: none; border-radius: 5px; }
    .btn-add { background: #27ae60; }
  `]
})
export class DashboardComponent {
  constructor(public authState: AuthStateService) {}
}
