import { Component, inject, signal } from '@angular/core';

import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

import { Router, RouterLink } from '@angular/router';

import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';

import { Auth } from '../../../core/services/auth';
import { RegisterRequest } from '../../../core/models/auth.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, PasswordModule, ButtonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private authService = inject(Auth);
  private router = inject(Router);

  loading = signal(false);
  errorMessage = signal('');

  registerForm = new FormGroup({
    displayName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^[a-zA-Z ]+$/)],
    }),

    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/),
      ],
    }),

    confirmPassword: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  onSubmit(): void {
    console.log('Register form valid:', this.registerForm.valid);

    if (this.loading()) {
      return;
    }

    this.errorMessage.set('');

    // Validate the form
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const formData = this.registerForm.getRawValue();

    // Check whether passwords match
    if (formData.password !== formData.confirmPassword) {
      this.errorMessage.set('Passwords do not match');
      return;
    }

    // Prepare registration request
    const data: RegisterRequest = {
      displayName: formData.displayName.trim(),
      email: formData.email.trim(),
      password: formData.password,
    };

    this.loading.set(true);

    // Call registration API
    this.authService.register(data).subscribe({
      next: (response) => {
        this.loading.set(false);
        this.router.navigate(['/login']);
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Registration failed');

        this.loading.set(false);
      },
    });
  }
}
