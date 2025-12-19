import { Component } from '@angular/core';
import { StatCard } from "../../../shared/components/statCard/statCard";

interface ProductoCompra {
  productoId: string;
  nombreProducto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

interface Compra {
  id: string;
  proveedor: string;
  fecha: Date;
  productos: ProductoCompra[];
  subtotal: number;
  iva: number;
  total: number;
  estado: 'pendiente' | 'recibida' | 'cancelada';
  factura: string;
  notas?: string;
}

interface Producto {
  id: string;
  nombre: string;
  precio: number;
  categoria: string;
}

@Component({
  selector: 'app-purchase-record',
  imports: [StatCard],
  templateUrl: './purchaseRecord.html',
})
export class PurchaseRecord {
  productosDisponibles: Producto[] = [
    { id: 'PROD-001', nombre: 'Cuaderno Espiral A4', precio: 4.50, categoria: 'Cuadernos' },
    { id: 'PROD-002', nombre: 'Bolígrafo BIC Azul', precio: 0.75, categoria: 'Escritura' },
    { id: 'PROD-003', nombre: 'Resma Papel Bond A4', precio: 12.00, categoria: 'Papel' },
    { id: 'PROD-004', nombre: 'Carpeta Manila', precio: 1.20, categoria: 'Archivo' },
    { id: 'PROD-005', nombre: 'Marcadores Permanentes', precio: 3.50, categoria: 'Escritura' },
    { id: 'PROD-006', nombre: 'Grapadora Metálica', precio: 8.50, categoria: 'Oficina' },
    { id: 'PROD-007', nombre: 'Tinta para Impresora HP', precio: 25.00, categoria: 'Tecnología' },
    { id: 'PROD-008', nombre: 'Post-it Amarillo', precio: 2.80, categoria: 'Adhesivos' },
    { id: 'PROD-009', nombre: 'Tijeras Escolares', precio: 3.20, categoria: 'Oficina' },
    { id: 'PROD-010', nombre: 'Regla Plástica 30cm', precio: 1.50, categoria: 'Oficina' }
  ];

  proveedores: string[] = [
    'Distribuidora Nacional',
    'BIC Colombia',
    'Papelería Central',
    'Sharpie Distribución',
    'Equipos de Oficina SAC',
    'HP Colombia',
    '3M Colombia',
    'Artículos Escolares'
  ];

  compras: Compra[] = [
    {
      id: 'COMP-001',
      proveedor: 'Distribuidora Nacional',
      fecha: new Date('2024-12-10'),
      productos: [
        { productoId: 'PROD-001', nombreProducto: 'Cuaderno Espiral A4', cantidad: 100, precioUnitario: 4.50, subtotal: 450.00 },
        { productoId: 'PROD-004', nombreProducto: 'Carpeta Manila', cantidad: 200, precioUnitario: 1.20, subtotal: 240.00 }
      ],
      subtotal: 690.00,
      iva: 131.10,
      total: 821.10,
      estado: 'recibida',
      factura: 'FAC-2024-001',
      notas: 'Entrega completa'
    },
    {
      id: 'COMP-002',
      proveedor: 'BIC Colombia',
      fecha: new Date('2024-12-12'),
      productos: [
        { productoId: 'PROD-002', nombreProducto: 'Bolígrafo BIC Azul', cantidad: 500, precioUnitario: 0.75, subtotal: 375.00 }
      ],
      subtotal: 375.00,
      iva: 71.25,
      total: 446.25,
      estado: 'recibida',
      factura: 'FAC-2024-002'
    },
    {
      id: 'COMP-003',
      proveedor: 'HP Colombia',
      fecha: new Date('2024-12-14'),
      productos: [
        { productoId: 'PROD-007', nombreProducto: 'Tinta para Impresora HP', cantidad: 50, precioUnitario: 25.00, subtotal: 1250.00 }
      ],
      subtotal: 1250.00,
      iva: 237.50,
      total: 1487.50,
      estado: 'pendiente',
      factura: 'FAC-2024-003',
      notas: 'Pendiente de entrega'
    },
    {
      id: 'COMP-004',
      proveedor: 'Papelería Central',
      fecha: new Date('2024-12-13'),
      productos: [
        { productoId: 'PROD-003', nombreProducto: 'Resma Papel Bond A4', cantidad: 100, precioUnitario: 12.00, subtotal: 1200.00 }
      ],
      subtotal: 1200.00,
      iva: 228.00,
      total: 1428.00,
      estado: 'recibida',
      factura: 'FAC-2024-004'
    }
  ];

  showModal = false;
  isEditMode = false;
  searchTerm = '';
  estadoFiltro = '';
  proveedorFiltro = '';

  nuevaCompra: Compra = this.getEmptyCompra();
  productosCompra: ProductoCompra[] = [];
  
  // Para agregar productos a la compra
  productoSeleccionado = '';
  cantidadProducto = 1;
  precioProducto = 0;

  showDeleteModal = false;
  compraToDelete: Compra | null = null;
  showDetailModal = false;
  compraDetail: Compra | null = null;

  getEmptyCompra(): Compra {
    return {
      id: '',
      proveedor: '',
      fecha: new Date(),
      productos: [],
      subtotal: 0,
      iva: 0,
      total: 0,
      estado: 'pendiente',
      factura: '',
      notas: ''
    };
  }

  get comprasFiltradas(): Compra[] {
    let resultado = this.compras;

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      resultado = resultado.filter(compra =>
        compra.id.toLowerCase().includes(term) ||
        compra.proveedor.toLowerCase().includes(term) ||
        compra.factura.toLowerCase().includes(term)
      );
    }

    if (this.proveedorFiltro) {
      resultado = resultado.filter(c => c.proveedor === this.proveedorFiltro);
    }

    if (this.estadoFiltro) {
      resultado = resultado.filter(c => c.estado === this.estadoFiltro);
    }

    return resultado;
  }

  get totalCompras(): number {
    return this.compras.length;
  }

  get comprasPendientes(): number {
    return this.compras.filter(c => c.estado === 'pendiente').length;
  }

  get comprasRecibidas(): number {
    return this.compras.filter(c => c.estado === 'recibida').length;
  }

  get totalGastado(): number {
    return this.compras
      .filter(c => c.estado === 'recibida')
      .reduce((total, c) => total + c.total, 0);
  }

  get subtotalCompraActual(): number {
    return this.productosCompra.reduce((sum, p) => sum + p.subtotal, 0);
  }

  get ivaCompraActual(): number {
    return this.subtotalCompraActual * 0.19;
  }

  get totalCompraActual(): number {
    return this.subtotalCompraActual + this.ivaCompraActual;
  }

  openModal(compra?: Compra): void {
    this.showModal = true;
    
    if (compra) {
      this.isEditMode = true;
      this.nuevaCompra = { ...compra };
      this.productosCompra = [...compra.productos];
    } else {
      this.isEditMode = false;
      this.nuevaCompra = this.getEmptyCompra();
      this.productosCompra = [];
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.nuevaCompra = this.getEmptyCompra();
    this.productosCompra = [];
    this.isEditMode = false;
    this.limpiarFormularioProducto();
  }

  agregarProducto(): void {
    if (!this.productoSeleccionado || this.cantidadProducto <= 0 || this.precioProducto <= 0) {
      return;
    }

    const producto = this.productosDisponibles.find(p => p.id === this.productoSeleccionado);
    if (!producto) return;

    // Verificar si el producto ya está en la lista
    const existente = this.productosCompra.find(p => p.productoId === this.productoSeleccionado);
    if (existente) {
      existente.cantidad += this.cantidadProducto;
      existente.subtotal = existente.cantidad * existente.precioUnitario;
    } else {
      const nuevoProducto: ProductoCompra = {
        productoId: producto.id,
        nombreProducto: producto.nombre,
        cantidad: this.cantidadProducto,
        precioUnitario: this.precioProducto,
        subtotal: this.cantidadProducto * this.precioProducto
      };
      this.productosCompra.push(nuevoProducto);
    }

    this.limpiarFormularioProducto();
  }

  eliminarProductoCompra(index: number): void {
    this.productosCompra.splice(index, 1);
  }

  limpiarFormularioProducto(): void {
    this.productoSeleccionado = '';
    this.cantidadProducto = 1;
    this.precioProducto = 0;
  }

  onProductoChange(): void {
    const producto = this.productosDisponibles.find(p => p.id === this.productoSeleccionado);
    if (producto) {
      this.precioProducto = producto.precio;
    }
  }

  guardarCompra(): void {
    if (this.productosCompra.length === 0) {
      alert('Debe agregar al menos un producto a la compra');
      return;
    }

    this.nuevaCompra.productos = [...this.productosCompra];
    this.nuevaCompra.subtotal = this.subtotalCompraActual;
    this.nuevaCompra.iva = this.ivaCompraActual;
    this.nuevaCompra.total = this.totalCompraActual;

    if (this.isEditMode) {
      const index = this.compras.findIndex(c => c.id === this.nuevaCompra.id);
      if (index !== -1) {
        this.compras[index] = { ...this.nuevaCompra };
      }
    } else {
      const newId = `COMP-${String(this.compras.length + 1).padStart(3, '0')}`;
      this.nuevaCompra.id = newId;
      this.nuevaCompra.fecha = new Date();
      
      this.compras.push({ ...this.nuevaCompra });
    }
    
    this.closeModal();
  }

  openDetailModal(compra: Compra): void {
    this.compraDetail = compra;
    this.showDetailModal = true;
  }

  closeDetailModal(): void {
    this.showDetailModal = false;
    this.compraDetail = null;
  }

  openDeleteModal(compra: Compra): void {
    this.compraToDelete = compra;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.compraToDelete = null;
  }

  confirmarEliminacion(): void {
    if (this.compraToDelete) {
      this.compras = this.compras.filter(c => c.id !== this.compraToDelete!.id);
      this.closeDeleteModal();
    }
  }

  getEstadoColor(estado: string): string {
    switch(estado) {
      case 'recibida': return 'bg-green-100 text-green-800';
      case 'pendiente': return 'bg-yellow-100 text-yellow-800';
      case 'cancelada': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getEstadoTexto(estado: string): string {
    switch(estado) {
      case 'recibida': return 'Recibida';
      case 'pendiente': return 'Pendiente';
      case 'cancelada': return 'Cancelada';
      default: return estado;
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  limpiarFiltros(): void {
    this.searchTerm = '';
    this.proveedorFiltro = '';
    this.estadoFiltro = '';
  }
}
