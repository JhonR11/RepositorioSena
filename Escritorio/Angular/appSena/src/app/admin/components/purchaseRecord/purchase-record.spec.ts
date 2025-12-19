import { PurchaseRecord } from './purchaseRecord';

describe('PurchaseRecord Component', () => {
  let component: PurchaseRecord;

  beforeEach(() => {
    component = new PurchaseRecord();
  });

  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe calcular correctamente el total de compras', () => {
    expect(component.totalCompras).toBe(component.compras.length);
  });

  it('debe contar correctamente las compras pendientes', () => {
    const pendientes = component.compras.filter(
      c => c.estado === 'pendiente'
    ).length;

    expect(component.comprasPendientes).toBe(pendientes);
  });

  it('debe calcular correctamente el total gastado solo con compras recibidas', () => {
    const totalEsperado = component.compras
      .filter(c => c.estado === 'recibida')
      .reduce((sum, c) => sum + c.total, 0);

    expect(component.totalGastado).toBe(totalEsperado);
  });

  it('debe agregar un producto a la compra', () => {
    component.productoSeleccionado = 'PROD-001';
    component.cantidadProducto = 2;
    component.precioProducto = 4.5;

    component.agregarProducto();

    expect(component.productosCompra.length).toBe(1);
    expect(component.productosCompra[0].subtotal).toBe(9);
  });

  it('debe incrementar la cantidad si el producto ya existe', () => {
    component.productoSeleccionado = 'PROD-001';
    component.cantidadProducto = 2;
    component.precioProducto = 4.5;
    component.agregarProducto();

    component.productoSeleccionado = 'PROD-001';
    component.cantidadProducto = 1;
    component.precioProducto = 4.5;
    component.agregarProducto();

    expect(component.productosCompra.length).toBe(1);
    expect(component.productosCompra[0].cantidad).toBe(3);
  });

  it('debe calcular correctamente subtotal, IVA y total de la compra actual', () => {
    component.productosCompra = [
      {
        productoId: 'PROD-001',
        nombreProducto: 'Cuaderno',
        cantidad: 2,
        precioUnitario: 10,
        subtotal: 20
      }
    ];

    expect(component.subtotalCompraActual).toBe(20);
    expect(component.ivaCompraActual).toBe(3.8);
    expect(component.totalCompraActual).toBe(23.8);
  });

  it('debe guardar una nueva compra', () => {
    component.productosCompra = [
      {
        productoId: 'PROD-001',
        nombreProducto: 'Cuaderno',
        cantidad: 1,
        precioUnitario: 10,
        subtotal: 10
      }
    ];

    const totalAntes = component.compras.length;

    component.guardarCompra();

    expect(component.compras.length).toBe(totalAntes + 1);
  });

  it('debe eliminar una compra', () => {
    const compra = component.compras[0];

    component.openDeleteModal(compra);
    component.confirmarEliminacion();

    const encontrada = component.compras.find(
      c => c.id === compra.id
    );

    expect(encontrada).toBeUndefined();
  });

  it('debe filtrar compras por proveedor', () => {
    component.proveedorFiltro = 'HP Colombia';

    const resultado = component.comprasFiltradas;

    expect(resultado.every(c => c.proveedor === 'HP Colombia')).toBe(true);
  });

  it('debe limpiar filtros correctamente', () => {
    component.searchTerm = 'COMP';
    component.proveedorFiltro = 'BIC Colombia';
    component.estadoFiltro = 'recibida';

    component.limpiarFiltros();

    expect(component.searchTerm).toBe('');
    expect(component.proveedorFiltro).toBe('');
    expect(component.estadoFiltro).toBe('');
  });
});
