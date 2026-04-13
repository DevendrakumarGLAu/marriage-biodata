import { Component, inject, OnInit } from '@angular/core';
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
export class LoginComponent implements OnInit {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  redirectUrl: string = '/'; // ✅ default redirect

  // ✅ FORM
  loginForm = this.fb.group({
    username: ['', [Validators.required]],
    password: ['', [Validators.required]]
  });

  ngOnInit(): void {
    // ✅ Get redirect URL from query params
    this.route.queryParams.subscribe(params => {
      this.redirectUrl = params['redirectUrl'] || '/';
    });

    // ✅ If already logged in → redirect immediately
    if (this.authService.isLoggedIn()) {
      this.router.navigateByUrl(this.redirectUrl);
    }
  }

  // ✅ LOGIN SUBMIT
  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const payload = {
      username: this.loginForm.value.username as string,
      password: this.loginForm.value.password as string
    };

    this.authService.login(payload).subscribe({
      next: (res) => {
        // ✅ Save token + user
        this.authService.setUser(res.access_token, res.user_id);

        // ✅ Redirect back to where user came from
        this.router.navigateByUrl(this.redirectUrl);
      },
      error: (err) => {
        console.error(err);
        alert('Login failed, please try again.');
      }
    });
  }
}