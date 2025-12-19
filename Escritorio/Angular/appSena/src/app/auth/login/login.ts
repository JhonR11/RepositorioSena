import { Component, OnInit } from '@angular/core';
import { RouterLink, Router } from "@angular/router";
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
})
export class Login implements OnInit {
  loginForm!: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  async onSubmit(): Promise<void> {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.loginForm.invalid) {
      this.markFormGroupTouched(this.loginForm);
      this.errorMessage = 'Por favor completa todos los campos correctamente';
      return;
    }

    const { email, password, rememberMe } = this.loginForm.value;
    this.isLoading = true;

    // try {
    //   const response = await fetch('http://localhost:7162/api/login', {
    //     method: 'POST',
    //     headers: {
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({
    //       email: email,
    //       password: password
    //     })
    //   });

    //   const data = await response.json();

    //   if (response.ok) {
    //     this.successMessage = 'Inicio de sesión exitoso';

    //     if (data.token && rememberMe) {
    //       console.log('Token:', data.token);
    //     }

    //     setTimeout(() => {
    //       this.loginForm.reset();
    //     }, 1500);

    //   } else {
    //     this.errorMessage = data.message || 'Credenciales incorrectas';
    //   }

    // } catch (error) {
    //   this.errorMessage = 'Error de conexión con el servidor';
    // } finally {
    //   this.isLoading = false;
    // }
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  get rememberMe() {
    return this.loginForm.get('rememberMe');
  }
}
