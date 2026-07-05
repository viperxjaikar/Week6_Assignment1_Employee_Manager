import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../../services/employee.service';

/** @author Gonuguntala Jaikar Ramu */
@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="form-container">
      <h2>{{ isEditMode ? 'Edit Employee' : 'Add Employee' }}</h2>
      <form [formGroup]="empForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label>Name *</label>
          <input type="text" formControlName="name" placeholder="Full name" />
          <div class="error" *ngIf="empForm.get('name')?.invalid && empForm.get('name')?.touched">Name is required.</div>
        </div>
        <div class="form-group">
          <label>Email *</label>
          <input type="email" formControlName="email" placeholder="Email" />
          <div class="error" *ngIf="empForm.get('email')?.invalid && empForm.get('email')?.touched">Valid email is required.</div>
        </div>
        <div class="form-group">
          <label>Department *</label>
          <select formControlName="department">
            <option value="">Select</option>
            <option value="Engineering">Engineering</option>
            <option value="HR">HR</option>
            <option value="Sales">Sales</option>
            <option value="Marketing">Marketing</option>
            <option value="Finance">Finance</option>
          </select>
          <div class="error" *ngIf="empForm.get('department')?.invalid && empForm.get('department')?.touched">Department is required.</div>
        </div>
        <div class="form-group">
          <label>Salary *</label>
          <input type="number" formControlName="salary" placeholder="Salary" />
          <div class="error" *ngIf="empForm.get('salary')?.invalid && empForm.get('salary')?.touched">Salary must be positive.</div>
        </div>
        <div class="error" *ngIf="errorMessage">{{ errorMessage }}</div>
        <div class="form-actions">
          <button type="submit" class="btn save" [disabled]="empForm.invalid">{{ isEditMode ? 'Update' : 'Create' }}</button>
          <button type="button" class="btn cancel" (click)="router.navigate(['/employees'])">Cancel</button>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .form-container { padding: 20px; max-width: 550px; }
    .form-group { margin-bottom: 16px; }
    .form-group label { display: block; margin-bottom: 5px; font-weight: 600; }
    .form-group input, .form-group select { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; font-size: 1rem; }
    .error { color: #e74c3c; font-size: 0.85rem; margin-top: 5px; }
    .form-actions { display: flex; gap: 15px; margin-top: 20px; }
    .btn { padding: 10px 30px; border: none; border-radius: 5px; cursor: pointer; color: white; font-size: 1rem; }
    .save { background: #27ae60; }
    .cancel { background: #95a5a6; }
    .btn:disabled { background: #ddd; }
  `]
})
export class EmployeeFormComponent implements OnInit {
  empForm!: FormGroup;
  isEditMode = false;
  editId!: number;
  errorMessage = '';

  constructor(private fb: FormBuilder, private employeeService: EmployeeService, public router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.empForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(1)]],
      active: [true]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.editId = +id;
      this.employeeService.getById(this.editId).subscribe({
        next: (emp) => this.empForm.patchValue(emp),
        error: (err) => this.errorMessage = err.message
      });
    }
  }

  onSubmit(): void {
    if (this.empForm.invalid) return;

    const obs = this.isEditMode
      ? this.employeeService.update(this.editId, this.empForm.value)
      : this.employeeService.create(this.empForm.value);

    obs.subscribe({
      next: () => this.router.navigate(['/employees']),
      error: (err) => this.errorMessage = err.message
    });
  }
}
