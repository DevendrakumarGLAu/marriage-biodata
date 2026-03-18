import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container d-flex justify-content-center align-items-center vh-100">
      <div class="card shadow p-4" style="width: 400px; border-radius: 12px; background: rgba(255, 255, 255, 0.9);">
        <h2 class="text-center mb-4 font-weight-bold text-success">Sign Up</h2>
        
        <form [formGroup]="signupForm" (ngSubmit)="onSubmit()">
          
          <div class="mb-3">
            <label for="username" class="form-label">Username</label>
            <input 
              type="text" 
              class="form-control" 
              id="username" 
              placeholder="Choose a username"
              formControlName="username"
              [ngClass]="{'is-invalid': signupForm.get('username')?.invalid && signupForm.get('username')?.touched}">
            <div class="invalid-feedback">Username is required</div>
          </div>
          
          <div class="mb-3">
            <label for="email" class="form-label">Email address</label>
            <input 
              type="email" 
              class="form-control" 
              id="email" 
              placeholder="Enter your email"
              formControlName="email"
              [ngClass]="{'is-invalid': signupForm.get('email')?.invalid && signupForm.get('email')?.touched}">
            <div class="invalid-feedback">A valid email is required</div>
          </div>
          
          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input 
              type="password" 
              class="form-control" 
              id="password" 
              placeholder="Create a password"
              formControlName="password"
              [ngClass]="{'is-invalid': signupForm.get('password')?.invalid && signupForm.get('password')?.touched}">
            <div class="invalid-feedback">Password must be at least 6 characters</div>
          </div>
          
          <button type="submit" class="btn btn-success w-100 py-2 fs-5 text-white" [disabled]="signupForm.invalid">
            Create Account
          </button>
        </form>
        
        <div class="text-center mt-3">
          <span class="text-muted">Already have an account? </span>
          <a routerLink="/login" class="text-decoration-none font-weight-bold text-success">Login</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
    }
  `]
})
export class SignupComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  signupForm = this.fb.group({
    username: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit(): void {
    if (this.signupForm.valid) {
      const username = this.signupForm.value.username as string;
      this.authService.signup(username);
      this.router.navigate(['/']);
    }
  }
}
