import { Component } from '@angular/core';

interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: string;
  bgColor: string;
  changePositive: boolean;
}

interface Order {
  id: string;
  cliente: string;
  producto: string;
  cantidad: number;
  total: number;
  estado: 'completado' | 'pendiente' | 'proceso';
}

interface LowStockProduct {
  nombre: string;
  stock: number;
  minimo: number;
  categoria: string;
}

interface TopProduct {
  nombre: string;
  ventas: number;
  ingresos: number;
}

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './Dashboard.html',
})


export class Dashboard {
  sidebarOpen = false;

  statsCards: StatCard[] = [
    {
      title: 'Ventas del Día',
      value: '$1,234.50',
      change: '+12.5%',
      icon: 'dollar-sign',
      bgColor: 'bg-gradient-to-br from-blue-500 to-blue-600',
      changePositive: true
    },
    {
      title: 'Productos en Stock',
      value: '2,847',
      change: '-3.2%',
      icon: 'package',
      bgColor: 'bg-gradient-to-br from-purple-500 to-purple-600',
      changePositive: false
    },
    {
      title: 'Órdenes Pendientes',
      value: '45',
      change: '+8.1%',
      icon: 'shopping-cart',
      bgColor: 'bg-gradient-to-br from-green-500 to-green-600',
      changePositive: true
    },
    {
      title: 'Clientes Activos',
      value: '1,234',
      change: '+15.3%',
      icon: 'users',
      bgColor: 'bg-gradient-to-br from-orange-500 to-orange-600',
      changePositive: true
    }
  ];

  recentOrders: Order[] = [
    { id: 'ORD-001', cliente: 'María González', producto: 'Cuadernos A4', cantidad: 50, total: 125.00, estado: 'completado' },
    { id: 'ORD-002', cliente: 'Juan Pérez', producto: 'Bolígrafos Azules', cantidad: 200, total: 80.00, estado: 'pendiente' },
    { id: 'ORD-003', cliente: 'Ana Martínez', producto: 'Carpetas', cantidad: 30, total: 45.00, estado: 'proceso' },
    { id: 'ORD-004', cliente: 'Carlos Ruiz', producto: 'Papel Bond', cantidad: 10, total: 150.00, estado: 'completado' },
    { id: 'ORD-005', cliente: 'Laura Silva', producto: 'Marcadores', cantidad: 75, total: 112.50, estado: 'pendiente' }
  ];

  lowStockProducts: LowStockProduct[] = [
    { nombre: 'Cuadernos Espiral', stock: 15, minimo: 50, categoria: 'Cuadernos' },
    { nombre: 'Tinta para Impresora', stock: 8, minimo: 30, categoria: 'Tecnología' },
    { nombre: 'Grapas', stock: 22, minimo: 100, categoria: 'Oficina' },
    { nombre: 'Post-it Amarillo', stock: 12, minimo: 50, categoria: 'Adhesivos' }
  ];

  topProducts: TopProduct[] = [
    { nombre: 'Bolígrafos BIC', ventas: 450, ingresos: 675.00 },
    { nombre: 'Cuadernos A4', ventas: 320, ingresos: 1280.00 },
    { nombre: 'Papel Bond', ventas: 280, ingresos: 4200.00 },
    { nombre: 'Carpetas Manila', ventas: 250, ingresos: 375.00 },
    { nombre: 'Marcadores', ventas: 180, ingresos: 540.00 }
  ];

  menuItems: string[] = ['Dashboard', 'Productos', 'Ventas', 'Clientes', 'Inventario', 'Reportes', 'Configuración'];

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'completado': return 'bg-green-100 text-green-800';
      case 'pendiente': return 'bg-yellow-100 text-yellow-800';
      case 'proceso': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getStatusText(status: string): string {
    switch(status) {
      case 'completado': return 'Completado';
      case 'pendiente': return 'Pendiente';
      case 'proceso': return 'En Proceso';
      default: return status;
    }
  }

  getStockPercentage(stock: number, minimo: number): number {
    return (stock / minimo) * 100;
  }
}
