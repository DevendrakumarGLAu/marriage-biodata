import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BiodataService } from '../../core/services/biodata.service';

@Component({
  selector: 'app-builder',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './builder.component.html'
})
export class BuilderComponent implements OnInit {

  templateId: string = 'resume';
  biodataForm!: FormGroup;
  userId: number = 1;
  livePreview: string = '';

  constructor(private fb: FormBuilder, private route: ActivatedRoute,
    private biodataService: BiodataService
  ) { }

  // CONFIGS
  resumeConfig = [
    {
      section: 'Personal Details',
      key: 'personal',
      type: 'group',
      fields: [
        { key: 'name', label: 'Full Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' }
      ]
    }
  ];

  marriageConfig = [
    {
      section: 'Personal Info',
      key: 'personal',
      type: 'group',
      fields: [
        { key: 'name', label: 'Name' },
        { key: 'dob', label: 'Date of Birth' },
        { key: 'height', label: 'Height' },
        { key: 'religion', label: 'Religion' },
        { key: 'photo', label: 'Photo', type: 'file' }
      ]
    },
    {
      section: 'Family',
      key: 'family',
      type: 'group',
      fields: [
        { key: 'father', label: 'Father' },
        { key: 'mother', label: 'Mother' }
      ]
    }
  ];

  formConfig: any[] = [];

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.templateId = params['type'] || 'resume';
      this.formConfig = this.templateId === 'marriage'
        ? this.marriageConfig
        : this.resumeConfig;


      this.buildForm();
    });

  }

  buildForm() {
    const group: any = {};

    this.formConfig.forEach(section => {
      if (section.type === 'group') {
        const g: any = {};
        section.fields.forEach((field: any) => g[field.key] = ['']);
        group[section.key] = this.fb.group(g);
      }

      if (section.type === 'array') {
        group[section.key] = this.fb.array([this.createArrayItem(section)]);
      }
    });

    this.biodataForm = this.fb.group(group);

  }

  createArrayItem(section: any): FormGroup {
    const g: any = {};
    section.fields.forEach((field: any) => g[field.key] = ['']);
    return this.fb.group(g);
  }

  getFormArray(key: string): FormArray {
    return this.biodataForm.get(key) as FormArray;
  }

  addItem(section: any) {
    this.getFormArray(section.key).push(this.createArrayItem(section));
  }

  removeItem(section: any, index: number) {
    this.getFormArray(section.key).removeAt(index);
  }

  onFileChange(event: any, sectionKey: string, fieldKey: string) {
    const file = event.target.files[0];
    if (!file) return;


    const reader = new FileReader();
    reader.onload = () => {
      this.biodataForm.get(sectionKey)?.get(fieldKey)?.setValue(reader.result);
    };
    reader.readAsDataURL(file);

  }

  // 🔥 PAYLOAD
  getPayload() {
    return {
      user_id: this.userId,
      template_id: this.templateId,
      data: this.biodataForm.value
    };
  }

  // 👁 SERVER PREVIEW
  previewServer() {
    this.biodataService.previewHtml(this.getPayload()).subscribe({
      next: html => {
        const win = window.open();
        win?.document.write(html);
      },
      error: err => console.error('Preview Error', err)
    });
  }

  // 💾 SAVE BIODATA
  saveData() {
    this.biodataService.saveBiodata(this.getPayload()).subscribe({
      next: res => alert('Biodata saved successfully!'),
      error: err => console.error('Save Error', err)
    });
  }

  // 📄 DOWNLOAD PDF
  downloadPdf() {
    this.biodataService.previewPdf(this.getPayload()).subscribe({
      next: blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `biodata_${this.userId}.pdf`;
        a.click();
      },
      error: err => console.error('PDF Error', err)
    });
  }

}
