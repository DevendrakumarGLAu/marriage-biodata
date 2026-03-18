import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TEMPLATES } from '../home/home.component';

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-light min-vh-100 py-5">
      <div class="container pt-4">
        <div class="text-center mb-5">
          <h1 class="display-4 fw-bold">All Templates</h1>
          <p class="lead text-muted">Browse our full collection of premium resume and biodata designs.</p>
        </div>
        
        <div class="row g-5">
          <div class="col-lg-4 col-md-6" *ngFor="let tpl of templates">
            <div class="card h-100 shadow-sm template-card border-0 rounded-4 overflow-hidden">
              <img [src]="tpl.image" [alt]="tpl.name" class="card-img-top bg-secondary" style="height: 300px; object-fit: cover; opacity: 0.9;">
              <div class="card-body d-flex flex-column p-4 bg-white">
                <h4 class="card-title fw-bold text-dark">{{tpl.name}}</h4>
                <p class="card-text text-muted flex-grow-1">{{tpl.description}}</p>
                <button (click)="useTemplate(tpl.id)" class="btn btn-outline-primary border-2 fw-bold rounded-pill mt-3 py-2 w-100">
                  Preview & Use
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .template-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .template-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 30px rgba(0,0,0,0.1) !important;
    }
  `]
})
export class TemplatesComponent {
  templates = TEMPLATES;
  private router = inject(Router);

  useTemplate(id: string): void {
    this.router.navigate(['/builder', id]);
  }
}
