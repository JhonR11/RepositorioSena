import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerManagement } from './customerManagement';
import { CommonModule } from '@angular/common';

describe('CustomerManagement Component', () => {

  let component: CustomerManagement;
  let fixture: ComponentFixture<CustomerManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonModule, CustomerManagement]
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1️⃣ Debe crearse correctamente
  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
    expect(component.clientes.length).toBeGreaterThan(0);
  });

  // 2️⃣ Debe filtrar clientes por nombre
  it('debe filtrar clientes por término de búsqueda', () => {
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
    component.nuevoCliente.nombre = 'Nuevo Cliente';
    component.nuevoCliente.email = 'nuevo@email.com';
    component.nuevoCliente.telefono = '3000000000';
    component.nuevoCliente.direccion = 'Dirección';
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
