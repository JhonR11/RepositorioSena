import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserManagement } from './userManagement';

describe('UserManagement Component', () => {

  let component: UserManagement;
  let fixture: ComponentFixture<UserManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserManagement]
    }).compileComponents();

    fixture = TestBed.createComponent(UserManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1️⃣ El componente se crea correctamente
  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
    expect(component.clientes.length).toBeGreaterThan(0);
  });

  // 2️⃣ Debe filtrar clientes por término de búsqueda
  it('debe filtrar clientes por búsqueda', () => {
    component.searchTerm = 'María';
    const resultado = component.clientesFiltrados;

    expect(resultado.length).toBe(1);
    expect(resultado[0].nombre).toContain('María');
  });

  // 3️⃣ Debe abrir el modal en modo creación
  it('debe abrir el modal en modo creación', () => {
    component.openModal();

    expect(component.showModal).toBe(true);
    expect(component.isEditMode).toBe(false);
    expect(component.nuevoCliente.id).toBe('');
  });

  // 4️⃣ Debe abrir el modal en modo edición
  it('debe abrir el modal en modo edición', () => {
    const cliente = component.clientes[0];
    component.openModal(cliente);

    expect(component.showModal).toBe(true);
    expect(component.isEditMode).toBe(true);
    expect(component.nuevoCliente.id).toBe(cliente.id);
  });

  // 5️⃣ Debe agregar un nuevo cliente
  it('debe agregar un nuevo cliente', () => {
    const totalInicial = component.clientes.length;

    component.openModal();
    component.nuevoCliente.nombre = 'Cliente Test';
    component.nuevoCliente.email = 'test@email.com';
    component.nuevoCliente.telefono = '3000000000';
    component.nuevoCliente.direccion = 'Dirección test';
    component.nuevoCliente.ciudad = 'Valledupar';

    component.guardarCliente();

    expect(component.clientes.length).toBe(totalInicial + 1);
  });

  // 6️⃣ Debe eliminar un cliente
  it('debe eliminar un cliente', () => {
    const cliente = component.clientes[0];

    component.openDeleteModal(cliente);
    component.confirmarEliminacion();

    expect(component.clientes.find(c => c.id === cliente.id)).toBeUndefined();
  });

});
