import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

export interface Template {
  id: string;
  name: string;
  description: string;
  image: string;
  type: 'resume' | 'marriage';
}

@Component({
  selector: 'app-templates',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './templates.component.html',
  styleUrls: ['./templates.component.scss']
})
export class TemplatesComponent {

  private router = inject(Router);

  // 🔹 TEMPLATE LIST (Resume + Marriage)
  templates: Template[] = [
    {
      id: 'modern',
      name: 'Modern Resume',
      description: 'Clean and professional resume layout.',
      image: 'assets/resume1.jpg',
      type: 'resume'
    },
    {
      id: 'classic',
      name: 'Classic Resume',
      description: 'Traditional resume format.',
      image: 'assets/resume2.jpg',
      type: 'resume'
    },
    {
      id: 'marriage1',
      name: 'Simple Marriage Biodata',
      description: 'Elegant biodata for matrimonial purposes.',
      image: 'assets/marriage1.jpg',
      type: 'marriage'
    },
    {
      id: 'marriage2',
      name: 'Premium Marriage Biodata',
      description: 'Stylish and detailed biodata design.',
      image: 'assets/marriage2.jpg',
      type: 'marriage'
    }
  ];

  selectedType: 'all' | 'resume' | 'marriage' = 'all';

  // 🔹 FILTERED LIST
  get filteredTemplates(): Template[] {
    if (this.selectedType === 'all') return this.templates;
    return this.templates.filter(t => t.type === this.selectedType);
  }

  // 🔹 NAVIGATE WITH TYPE
  useTemplate(tpl: Template): void {
    this.router.navigate(['/builder', tpl.id], {
      queryParams: { type: tpl.type }
    });
  }

  // 🔹 FILTER BUTTON
  filter(type: 'all' | 'resume' | 'marriage') {
    this.selectedType = type;
  }
}