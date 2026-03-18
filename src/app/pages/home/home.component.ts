import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MobleOuterFooterComponent } from '../moble-outer-footer/moble-outer-footer.component';

export interface TemplateDef {
  id: string;
  name: string;
  image: string;
  description: string;
}

export const TEMPLATES: TemplateDef[] = [
  { id: 'classic', name: 'Classic Professional', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=500&fit=crop', description: 'Clean, traditional layout perfect for corporate roles.' },
  { id: 'modern', name: 'Modern Creative', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=500&fit=crop', description: 'Stand out with bold colors and a striking sidebar.' },
  { id: 'minimalist', name: 'Minimalist Clean', image: 'https://images.unsplash.com/photo-1611076936306-03aabf9d9847?w=400&h=500&fit=crop', description: 'Less is more. A beautiful, distraction-free resume.' }
];

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, MobleOuterFooterComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']

})
export class HomeComponent {
  templates = TEMPLATES;
  private router = inject(Router);

  useTemplate(id: string): void {
    // Navigate directly to builder; AuthGuard will handle redirecting to login if not authenticated
    this.router.navigate(['/builder', id]);
  }
}
