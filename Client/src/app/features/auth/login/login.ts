import { Component, inject, signal } from '@angular/core';

import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

import { Router, RouterLink } from '@angular/router';

import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';

import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, InputTextModule, PasswordModule, ButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authService = inject(Auth);
  private router = inject(Router);

  loading = signal(false);
  errorMessage = signal('');

  loginForm = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),

    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)],
    }),
  });

  onSubmit(): void {
    if (this.loading()) {
      return;
    }

    this.errorMessage.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);

    const credentials = this.loginForm.getRawValue();

    console.log('Frontend password length:', credentials.password.length);
    console.log(
      'Contains surrounding whitespace:',
      credentials.password !== credentials.password.trim(),
    );

    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.authService.saveAuth(response);

        this.loading.set(false);

        const role = response.data.user.role;

        if (role === 'author') {
          this.router.navigate(['/author/dashboard']);
        } else {
          this.router.navigate(['/articles']);
        }
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Login failed');

        this.loading.set(false);
      },
    });
  }
}
