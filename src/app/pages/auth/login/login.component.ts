import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container d-flex justify-content-center align-items-center vh-100">
      <div class="card shadow p-4" style="width: 400px; border-radius: 12px; background: rgba(255, 255, 255, 0.9);">
        <h2 class="text-center mb-4 font-weight-bold text-primary">Login</h2>
        
        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label for="username" class="form-label">Username</label>
            <input 
              type="text" 
              class="form-control" 
              id="username" 
              placeholder="Enter your username"
              formControlName="username"
              [ngClass]="{'is-invalid': loginForm.get('username')?.invalid && loginForm.get('username')?.touched}">
            <div class="invalid-feedback">Username is required</div>
          </div>
          
          <div class="mb-3">
            <label for="password" class="form-label">Password</label>
            <input 
              type="password" 
              class="form-control" 
              id="password" 
              placeholder="Enter your password"
              formControlName="password"
              [ngClass]="{'is-invalid': loginForm.get('password')?.invalid && loginForm.get('password')?.touched}">
            <div class="invalid-feedback">Password must be at least 6 characters</div>
          </div>
          
          <button type="submit" class="btn btn-primary w-100 py-2 fs-5" [disabled]="loginForm.invalid">
            Login
          </button>
        </form>
        
        <div class="text-center mt-3">
          <span class="text-muted">Don't have an account? </span>
          <a routerLink="/signup" class="text-decoration-none font-weight-bold">Sign up</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container {
      background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);
    }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit(): void {
    if (this.loginForm.valid) {
      const username = this.loginForm.value.username as string;
      this.authService.login(username);
      
      const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
      this.router.navigateByUrl(returnUrl);
    }
  }
}
