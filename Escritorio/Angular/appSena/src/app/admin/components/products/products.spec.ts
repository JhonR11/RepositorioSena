import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Products } from './products';

describe('Products Component', () => {

  let component: Products;
  let fixture: ComponentFixture<Products>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Products]
    }).compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1️⃣ El componente se crea correctamente
  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
    expect(component.productos.length).toBeGreaterThan(0);
  });

  // 2️⃣ Debe filtrar productos por búsqueda
  it('debe filtrar productos por término de búsqueda', () => {
    component.searchTerm = 'Cuaderno';
    const resultado = component.productosFiltrados;

    expect(resultado.length).toBe(1);
    expect(resultado[0].nombre).toContain('Cuaderno');
  });

  // 3️⃣ Debe filtrar productos por categoría
  it('debe filtrar productos por categoría', () => {
    component.categoriaFiltro = 'Oficina';
    const resultado = component.productosFiltrados;

    expect(resultado.every(p => p.categoria === 'Oficina')).toBe(true);
  });

  // 4️⃣ Debe abrir el modal en modo creación
  it('debe abrir el modal en modo creación', () => {
    component.openModal();

    expect(component.showModal).toBe(true);
    expect(component.isEditMode).toBe(false);
    expect(component.nuevoProducto.id).toBe('');
  });

  // 5️⃣ Debe abrir el modal en modo edición
  it('debe abrir el modal en modo edición', () => {
    const producto = component.productos[0];
    component.openModal(producto);

    expect(component.showModal).toBe(true);
    expect(component.isEditMode).toBe(true);
    expect(component.nuevoProducto.id).toBe(producto.id);
  });

  // 6️⃣ Debe agregar un nuevo producto
  it('debe agregar un nuevo producto', () => {
    const totalInicial = component.productos.length;

    component.openModal();
    component.nuevoProducto.nombre = 'Producto Test';
    component.nuevoProducto.categoria = 'Escolar';
    component.nuevoProducto.descripcion = 'Producto de prueba';
    component.nuevoProducto.precio = 10;
    component.nuevoProducto.stock = 20;
    component.nuevoProducto.stockMinimo = 5;
    component.nuevoProducto.proveedor = 'Proveedor Test';
    component.nuevoProducto.codigoBarras = '123456';

    component.guardarProducto();

    expect(component.productos.length).toBe(totalInicial + 1);
  });

  // 7️⃣ Debe eliminar un producto
  it('debe eliminar un producto', () => {
    const producto = component.productos[0];
    component.openDeleteModal(producto);
    component.confirmarEliminacion();

    expect(component.productos.find(p => p.id === producto.id)).toBeUndefined();
  });

  // 8️⃣ Debe limpiar los filtros
  it('debe limpiar los filtros', () => {
    component.searchTerm = 'test';
    component.categoriaFiltro = 'Oficina';
    component.estadoFiltro = 'disponible';

    component.limpiarFiltros();

    expect(component.searchTerm).toBe('');
    expect(component.categoriaFiltro).toBe('');
    expect(component.estadoFiltro).toBe('');
  });

});
