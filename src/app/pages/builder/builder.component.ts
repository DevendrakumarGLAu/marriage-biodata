import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BiodataService } from '../../core/services/biodata.service';

@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: 'builder.component.html',
  styleUrls: ['./builder.component.scss']
})
export class BuilderComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private biodataService = inject(BiodataService);

  templateId: string = 'modern';
  isSubmitting = false;
  submitMessage = '';

  biodataForm: FormGroup = this.fb.group({
    personalDetails: this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      address: ['']
    }),
    education: this.fb.array([this.createEducationGroup()]),
    experience: this.fb.array([this.createExperienceGroup()]),
    skills: [''],
    summary: ['']
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.templateId = params.get('templateId') || 'modern';
    });
  }

  // Getters for template convenience
  get pDetails() { return this.biodataForm.get('personalDetails') as FormGroup; }
  get educationArray() { return this.biodataForm.get('education') as FormArray; }
  get experienceArray() { return this.biodataForm.get('experience') as FormArray; }

  get educationControls() { return this.educationArray.controls as FormGroup[]; }
  get experienceControls() { return this.experienceArray.controls as FormGroup[]; }

  createEducationGroup(): FormGroup {
    return this.fb.group({
      degree: [''],
      institution: [''],
      year: ['']
    });
  }

  createExperienceGroup(): FormGroup {
    return this.fb.group({
      company: [''],
      role: [''],
      duration: ['']
    });
  }

  addEducation(): void {
    this.educationArray.push(this.createEducationGroup());
  }

  removeEducation(index: number): void {
    if (this.educationArray.length > 1) {
      this.educationArray.removeAt(index);
    }
  }

  addExperience(): void {
    this.experienceArray.push(this.createExperienceGroup());
  }

  removeExperience(index: number): void {
    if (this.experienceArray.length > 1) {
      this.experienceArray.removeAt(index);
    }
  }

  onSubmit(): void {
    if (this.biodataForm.invalid) {
      this.biodataForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';

    const payload = {
      ...this.biodataForm.value,
      templateId: this.templateId
    };

    this.biodataService.saveBiodata(payload).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        if (res.success) {
          this.submitMessage = res.message;
          setTimeout(() => this.submitMessage = '', 5000);
        }
      },
      error: () => {
        this.isSubmitting = false;
      }
    });
  }
}
