import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  
  // Signal to hold auth state reactively
  isAuthenticated = signal<boolean>(this.hasToken());

  constructor(private router: Router) {}

  private hasToken(): boolean {
    if (typeof localStorage !== 'undefined') {
      return !!localStorage.getItem(this.TOKEN_KEY);
    }
    return false;
  }

  login(username: string): void {
    // Mock login, storing a dummy token
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.TOKEN_KEY, `token_for_${username}`);
      this.isAuthenticated.set(true);
    }
  }

  signup(username: string): void {
    // Mock signup
    this.login(username);
  }

  logout(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.TOKEN_KEY);
      this.isAuthenticated.set(false);
      this.router.navigate(['/login']);
    }
  }

  getToken(): string | null {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }
}
