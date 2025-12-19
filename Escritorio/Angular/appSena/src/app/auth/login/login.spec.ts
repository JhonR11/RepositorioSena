import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { Router } from '@angular/router';

describe('Login Component', () => {

  let component: Login;
  let fixture: ComponentFixture<Login>;

  const routerMock = {
    navigate: jest.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1️⃣ El formulario se crea correctamente
  it('debe crear el formulario de login', () => {
    expect(component.loginForm).toBeDefined();
    expect(component.loginForm.controls['email']).toBeDefined();
    expect(component.loginForm.controls['password']).toBeDefined();
    expect(component.loginForm.controls['rememberMe']).toBeDefined();
  });

  // 2️⃣ Formulario inválido muestra mensaje de error
  it('debe mostrar mensaje de error si el formulario es inválido', async () => {
    component.loginForm.setValue({
      email: '',
      password: '',
      rememberMe: false
    });

    await component.onSubmit();

    expect(component.errorMessage).toBe(
      'Por favor completa todos los campos correctamente'
    );
    expect(component.isLoading).toBe(false);
  });

  // 3️⃣ Formulario válido activa el loading
  it('debe activar isLoading cuando el formulario es válido', async () => {
    component.loginForm.setValue({
      email: 'test@mail.com',
      password: '123456',
      rememberMe: false
    });

    await component.onSubmit();

    expect(component.loginForm.valid).toBe(true);
    expect(component.isLoading).toBe(true);
    expect(component.errorMessage).toBe('');
  });

});
