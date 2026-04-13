import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MobleOuterFooterComponent } from '../moble-outer-footer/moble-outer-footer.component';

export interface TemplateDef {
  id: string;
  name: string;
  image: string;
  description: string;
  type: 'resume' | 'marriage';
}

export const TEMPLATES: TemplateDef[] = [

  // 🔹 RESUME
  {
    id: 'classic',
    name: 'Classic Professional',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=500&fit=crop',
    description: 'Clean, traditional layout perfect for corporate roles.',
    type: 'resume'
  },
  {
    id: 'modern',
    name: 'Modern Creative',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=500&fit=crop',
    description: 'Stand out with bold colors and a striking sidebar.',
    type: 'resume'
  },
  {
    id: 'minimalist',
    name: 'Minimalist Clean',
    image: 'https://images.unsplash.com/photo-1611076936306-03aabf9d9847?w=400&h=500&fit=crop',
    description: 'Minimal and distraction-free resume design.',
    type: 'resume'
  },

  // 🔹 MARRIAGE BIODATA
  {
    id: 'marriage-classic',
    name: 'Traditional Biodata',
    image: 'https://images.unsplash.com/photo-1603575448368-153f093fd0e8?w=400&h=500&fit=crop',
    description: 'Simple and traditional marriage biodata format.',
    type: 'marriage'
  },
  {
    id: 'marriage-modern',
    name: 'Modern Biodata',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=400&h=500&fit=crop',
    description: 'Modern styled biodata with clean layout.',
    type: 'marriage'
  }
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

  useTemplate(tpl: TemplateDef): void {
  const redirectUrl = `/builder/${tpl.id}?type=${tpl.type}`;

  this.router.navigate(['/login'], {
    queryParams: { redirectUrl }
  });
}
}