import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Register } from './register';

describe('Register Component', () => {

  let component: Register;
  let fixture: ComponentFixture<Register>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Register] 
    }).compileComponents();

    fixture = TestBed.createComponent(Register);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });


  it('debe crear el formulario de registro', () => {
    expect(component.registerForm).toBeDefined();
    expect(component.registerForm.controls['email']).toBeDefined();
    expect(component.registerForm.controls['password']).toBeDefined();
    expect(component.registerForm.controls['confirmPassword']).toBeDefined();
    expect(component.registerForm.controls['acceptTerms']).toBeDefined();
  });

  it('debe marcar error si las contraseñas no coinciden', () => {
    component.registerForm.setValue({
      email: 'test@mail.com',
      password: '12345678',
      confirmPassword: '87654321',
      acceptTerms: true
    });

    expect(component.registerForm.errors).toEqual({ passwordMismatch: true });
    expect(
      component.registerForm.get('confirmPassword')?.hasError('passwordMismatch')
    ).toBe(true);
  });

  it('debe ser válido cuando los datos del formulario son correctos', () => {
    component.registerForm.setValue({
      email: 'test@mail.com',
      password: '12345678',
      confirmPassword: '12345678',
      acceptTerms: true
    });

    expect(component.registerForm.valid).toBe(true);
  });

  it('no debe activar isSubmitting si el formulario es inválido', () => {
    component.registerForm.setValue({
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false
    });

    component.onSubmit();

    expect(component.registerForm.invalid).toBe(true);
    expect(component.isSubmitting).toBe(false);
  });


  it('debe activar isSubmitting si el formulario es válido', () => {
    component.registerForm.setValue({
      email: 'test@mail.com',
      password: '12345678',
      confirmPassword: '12345678',
      acceptTerms: true
    });

    component.onSubmit();

    expect(component.registerForm.valid).toBe(true);
    expect(component.isSubmitting).toBe(true);
    expect(component.errorMessage).toBe('');
  });

});
