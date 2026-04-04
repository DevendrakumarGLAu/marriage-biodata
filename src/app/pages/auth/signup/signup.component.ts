import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;

  // ✅ JSON Form Config
  formConfig = [

    {
      name: 'firstName',
      label: 'First Name',
      type: 'text',
      placeholder: 'Enter your first name',
      validators: ['required']
    },
    {
      name: 'middleName',
      label: 'Middle Name',
      type: 'text',
      placeholder: 'Enter your middle name',
      validators: []
    },
    {
      name: 'lastName',
      label: 'Last Name',
      type: 'text',
      placeholder: 'Enter your last name',
      validators: ['required']
    },
    {
      name: 'mobile',
      label: 'Mobile Number',
      type: 'tel',
      placeholder: 'Enter your mobile number',
      validators: ['required']
    },
    {
      name: 'email',
      label: 'Email address',
      type: 'email',
      placeholder: 'Enter your email',
      validators: ['required', 'email']
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      placeholder: 'Create a password',
      validators: ['required', 'minLength:6']
    },
    {
      name: 'confirmPassword',
      label: 'Confirm Password',
      type: 'password',
      placeholder: 'Confirm your password',
      validators: ['required', 'minLength:6']
    },
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    const group: any = {};

    this.formConfig.forEach(field => {
      group[field.name] = ['', this.mapValidators(field.validators)];
    });

    this.signupForm = this.fb.group(group);
  }

  // ✅ Convert string validators → Angular validators
  mapValidators(validators: string[]) {
    const formValidators: any = [];

    validators.forEach(v => {
      if (v === 'required') formValidators.push(Validators.required);
      if (v === 'email') formValidators.push(Validators.email);

      if (v.startsWith('minLength')) {
        const length = Number(v.split(':')[1]);
        formValidators.push(Validators.minLength(length));
      }
    });

    return formValidators;
  }

  // ✅ Dynamic error messages
  getErrorMessage(fieldName: string): string {
    const control = this.signupForm.get(fieldName);

    if (!control || !control.errors) return '';

    if (control.errors['required']) return 'This field is required';
    if (control.errors['email']) return 'Invalid email format';
    if (control.errors['minlength']) return 'Minimum 6 characters required';

    return 'Invalid field';
  }

  // ✅ Submit
  onSubmit(): void {
    if (this.signupForm.valid) {

      const payload = this.signupForm.value; // ✅ send everything

      this.authService.signup(payload).subscribe({
        next: () => {
          alert('Account created successfully!');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error(err);
          alert('Signup failed, try again.');
        }
      });
    }
  }
}