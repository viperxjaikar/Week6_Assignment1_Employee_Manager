import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/app.models';

/** @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="emp-list">
      <h2>Employees</h2>
      <div *ngIf="loading" class="loading">Loading...</div>
      <div *ngIf="error" class="error">{{ error }}</div>

      <table *ngIf="employees.length > 0" class="table">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Email</th><th>Department</th><th>Salary</th><th>Actions</th></tr>
        </thead>
        <tbody>
          <tr *ngFor="let emp of employees">
            <td>{{ emp.id }}</td>
            <td>{{ emp.name }}</td>
            <td>{{ emp.email }}</td>
            <td>{{ emp.department }}</td>
            <td>{{ emp.salary | number }}</td>
            <td>
              <a [routerLink]="['/employees/edit', emp.id]" class="btn edit">Edit</a>
              <button (click)="onDelete(emp.id!)" class="btn delete">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
      <div *ngIf="!loading && employees.length === 0 && !error" class="no-data">No employees found.</div>
    </div>
  `,
  styles: [`
    .emp-list { padding: 20px; }
    .table { width: 100%; border-collapse: collapse; margin-top: 15px; }
    .table th, .table td { padding: 12px 15px; text-align: left; border-bottom: 1px solid #eee; }
    .table th { background: #1a1a2e; color: white; }
    .table tr:hover { background: #f9f9f9; }
    .btn { padding: 5px 12px; border: none; border-radius: 4px; cursor: pointer; text-decoration: none; color: white; font-size: 0.85rem; margin-right: 5px; }
    .edit { background: #f39c12; }
    .delete { background: #e74c3c; }
    .loading, .no-data { padding: 40px; text-align: center; color: #999; }
    .error { color: #e74c3c; padding: 15px; background: #fde; border-radius: 5px; }
  `]
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  loading = false;
  error = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.employeeService.getAll().subscribe({
      next: (data) => { this.employees = data; this.loading = false; },
      error: (err) => { this.error = err.message; this.loading = false; }
    });
  }

  onDelete(id: number): void {
    if (confirm('Delete this employee?')) {
      this.employeeService.delete(id).subscribe({
        next: () => this.loadEmployees(),
        error: (err) => this.error = err.message
      });
    }
  }
}
