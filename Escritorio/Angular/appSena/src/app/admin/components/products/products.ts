import { Component } from '@angular/core';

interface Producto {
  id: string;
  nombre: string;
  categoria: string;
  descripcion: string;
  precio: number;
  stock: number;
  stockMinimo: number;
  proveedor: string;
  codigoBarras: string;
  estado: 'disponible' | 'agotado' | 'descontinuado';
  imagen?: string;
}

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
})
export class Products {
  productos: Producto[] = [
    {
      id: 'PROD-001',
      nombre: 'Cuaderno Espiral A4',
      categoria: 'Cuadernos',
      descripcion: 'Cuaderno universitario de 100 hojas rayadas',
      precio: 4.50,
      stock: 150,
      stockMinimo: 50,
      proveedor: 'Distribuidora Nacional',
      codigoBarras: '7891234567890',
      estado: 'disponible'
    },
    {
      id: 'PROD-002',
      nombre: 'Bolígrafo BIC Azul',
      categoria: 'Escritura',
      descripcion: 'Bolígrafo de tinta azul, punta fina',
      precio: 0.75,
      stock: 500,
      stockMinimo: 100,
      proveedor: 'BIC Colombia',
      codigoBarras: '7891234567891',
      estado: 'disponible'
    },
    {
      id: 'PROD-003',
      nombre: 'Resma Papel Bond A4',
      categoria: 'Papel',
      descripcion: 'Resma de 500 hojas papel bond blanco 75g',
      precio: 12.00,
      stock: 80,
      stockMinimo: 30,
      proveedor: 'Papelería Central',
      codigoBarras: '7891234567892',
      estado: 'disponible'
    },
    {
      id: 'PROD-004',
      nombre: 'Carpeta Manila',
      categoria: 'Archivo',
      descripcion: 'Carpeta manila tamaño oficio',
      precio: 1.20,
      stock: 250,
      stockMinimo: 100,
      proveedor: 'Distribuidora Nacional',
      codigoBarras: '7891234567893',
      estado: 'disponible'
    },
    {
      id: 'PROD-005',
      nombre: 'Marcadores Permanentes',
      categoria: 'Escritura',
      descripcion: 'Set de 4 marcadores permanentes colores surtidos',
      precio: 3.50,
      stock: 120,
      stockMinimo: 50,
      proveedor: 'Sharpie Distribución',
      codigoBarras: '7891234567894',
      estado: 'disponible'
    },
    {
      id: 'PROD-006',
      nombre: 'Grapadora Metálica',
      categoria: 'Oficina',
      descripcion: 'Grapadora metálica capacidad 25 hojas',
      precio: 8.50,
      stock: 45,
      stockMinimo: 20,
      proveedor: 'Equipos de Oficina SAC',
      codigoBarras: '7891234567895',
      estado: 'disponible'
    },
    {
      id: 'PROD-007',
      nombre: 'Tinta para Impresora HP',
      categoria: 'Tecnología',
      descripcion: 'Cartucho de tinta negra HP 664',
      precio: 25.00,
      stock: 8,
      stockMinimo: 15,
      proveedor: 'HP Colombia',
      codigoBarras: '7891234567896',
      estado: 'disponible'
    },
    {
      id: 'PROD-008',
      nombre: 'Post-it Amarillo',
      categoria: 'Adhesivos',
      descripcion: 'Notas adhesivas 3x3 pulgadas, 100 hojas',
      precio: 2.80,
      stock: 12,
      stockMinimo: 50,
      proveedor: '3M Colombia',
      codigoBarras: '7891234567897',
      estado: 'disponible'
    },
    {
      id: 'PROD-009',
      nombre: 'Tijeras Escolares',
      categoria: 'Oficina',
      descripcion: 'Tijeras de 8 pulgadas punta roma',
      precio: 3.20,
      stock: 0,
      stockMinimo: 30,
      proveedor: 'Distribuidora Nacional',
      codigoBarras: '7891234567898',
      estado: 'agotado'
    },
    {
      id: 'PROD-010',
      nombre: 'Regla Plástica 30cm',
      categoria: 'Oficina',
      descripcion: 'Regla transparente con medidas en cm y pulgadas',
      precio: 1.50,
      stock: 200,
      stockMinimo: 50,
      proveedor: 'Artículos Escolares',
      codigoBarras: '7891234567899',
      estado: 'disponible'
    }
  ];

  categorias: string[] = [
    'Cuadernos',
    'Escritura',
    'Papel',
    'Archivo',
    'Oficina',
    'Tecnología',
    'Adhesivos',
    'Arte',
    'Escolar'
  ];

  showModal = false;
  isEditMode = false;
  searchTerm = '';
  categoriaFiltro = '';
  estadoFiltro = '';

  nuevoProducto: Producto = this.getEmptyProducto();

  showDeleteModal = false;
  productoToDelete: Producto | null = null;

  getEmptyProducto(): Producto {
    return {
      id: '',
      nombre: '',
      categoria: '',
      descripcion: '',
      precio: 0,
      stock: 0,
      stockMinimo: 0,
      proveedor: '',
      codigoBarras: '',
      estado: 'disponible'
    };
  }

  get productosFiltrados(): Producto[] {
    let resultado = this.productos;

    // Filtro por búsqueda
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      resultado = resultado.filter(producto =>
        producto.nombre.toLowerCase().includes(term) ||
        producto.descripcion.toLowerCase().includes(term) ||
        producto.codigoBarras.includes(term) ||
        producto.proveedor.toLowerCase().includes(term)
      );
    }

    // Filtro por categoría
    if (this.categoriaFiltro) {
      resultado = resultado.filter(p => p.categoria === this.categoriaFiltro);
    }

    // Filtro por estado
    if (this.estadoFiltro) {
      resultado = resultado.filter(p => p.estado === this.estadoFiltro);
    }

    return resultado;
  }

  get totalProductos(): number {
    return this.productos.length;
  }

  get productosDisponibles(): number {
    return this.productos.filter(p => p.estado === 'disponible' && p.stock > 0).length;
  }

  get productosStockBajo(): number {
    return this.productos.filter(p => p.stock < p.stockMinimo && p.stock > 0).length;
  }

  get productosAgotados(): number {
    return this.productos.filter(p => p.stock === 0).length;
  }

  get valorInventario(): number {
    return this.productos.reduce((total, p) => total + (p.precio * p.stock), 0);
  }

  openModal(producto?: Producto): void {
    this.showModal = true;
    
    if (producto) {
      this.isEditMode = true;
      this.nuevoProducto = { ...producto };
    } else {
      this.isEditMode = false;
      this.nuevoProducto = this.getEmptyProducto();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.nuevoProducto = this.getEmptyProducto();
    this.isEditMode = false;
  }

  guardarProducto(): void {
    // Actualizar estado según stock
    if (this.nuevoProducto.stock === 0) {
      this.nuevoProducto.estado = 'agotado';
    } else if (this.nuevoProducto.estado === 'agotado' && this.nuevoProducto.stock > 0) {
      this.nuevoProducto.estado = 'disponible';
    }

    if (this.isEditMode) {
      // Actualizar producto existente
      const index = this.productos.findIndex(p => p.id === this.nuevoProducto.id);
      if (index !== -1) {
        this.productos[index] = { ...this.nuevoProducto };
      }
    } else {
      // Crear nuevo producto
      const newId = `PROD-${String(this.productos.length + 1).padStart(3, '0')}`;
      this.nuevoProducto.id = newId;
      
      this.productos.push({ ...this.nuevoProducto });
    }
    
    this.closeModal();
  }

  openDeleteModal(producto: Producto): void {
    this.productoToDelete = producto;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.productoToDelete = null;
  }

  confirmarEliminacion(): void {
    if (this.productoToDelete) {
      this.productos = this.productos.filter(p => p.id !== this.productoToDelete!.id);
      this.closeDeleteModal();
    }
  }

  getEstadoColor(estado: string): string {
    switch(estado) {
      case 'disponible': return 'bg-green-100 text-green-800';
      case 'agotado': return 'bg-red-100 text-red-800';
      case 'descontinuado': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getEstadoTexto(estado: string): string {
    switch(estado) {
      case 'disponible': return 'Disponible';
      case 'agotado': return 'Agotado';
      case 'descontinuado': return 'Descontinuado';
      default: return estado;
    }
  }

  getStockClass(stock: number, minimo: number): string {
    if (stock === 0) return 'text-red-600 font-bold';
    if (stock < minimo) return 'text-orange-600 font-bold';
    return 'text-green-600 font-semibold';
  }

  limpiarFiltros(): void {
    this.searchTerm = '';
    this.categoriaFiltro = '';
    this.estadoFiltro = '';
  }
}
