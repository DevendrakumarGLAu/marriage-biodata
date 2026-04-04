import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });


  onSubmit(): void {
    if (this.loginForm.valid) {
      const payload = {
        username: this.loginForm.value.username as string,
        password: this.loginForm.value.password as string
      };

      this.authService.login(payload).subscribe({
        next: (res) => {
          // Store token and user in localStorage
          this.authService.setUser(res.access_token, res.user_id);
          // Navigate to returnUrl or home
          const returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
          this.router.navigateByUrl(returnUrl);
        },
        error: (err) => {
          console.error(err);
          alert('Login failed, please try again.');
        }
      });
    }
  }
}
