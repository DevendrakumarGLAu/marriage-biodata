import { Component, inject } from "@angular/core";
import { AuthService } from "../../core/services/auth.service";
import { Router, RouterLink, RouterLinkActive } from "@angular/router";
import { CommonModule } from "@angular/common";

@Component({
    selector: "app-outer-header",
    standalone: true,
    imports: [RouterLink, RouterLinkActive, CommonModule],
    templateUrl: "./outer-header.component.html",
    styleUrls: ["./outer-header.component.scss"]
})

export class OuterHeaderComponent {
    authService = inject(AuthService);
    private router = inject(Router);
  
  // Expose the signal state
  isAuthenticated = this.authService.isAuthenticated;
    // This component is currently empty and serves as a placeholder for the outer header.
    // Future enhancements can include navigation links, branding, or user authentication status.

      logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}