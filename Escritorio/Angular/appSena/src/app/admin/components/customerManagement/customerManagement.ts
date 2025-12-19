import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface Cliente {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  fechaRegistro: Date;
  totalCompras: number;
  estado: 'activo' | 'inactivo';
}

@Component({
  selector: 'app-customer-management',
  imports: [CommonModule],
  templateUrl: './customerManagement.html',
})
export class CustomerManagement {
  clientes: Cliente[] = [
    {
      id: 'CLI-001',
      nombre: 'María González',
      email: 'maria.gonzalez@email.com',
      telefono: '300-123-4567',
      direccion: 'Calle 45 #12-34',
      ciudad: 'Valledupar',
      fechaRegistro: new Date('2024-01-15'),
      totalCompras: 2450.50,
      estado: 'activo'
    },
    {
      id: 'CLI-002',
      nombre: 'Juan Pérez',
      email: 'juan.perez@email.com',
      telefono: '301-234-5678',
      direccion: 'Carrera 20 #30-15',
      ciudad: 'Valledupar',
      fechaRegistro: new Date('2024-02-20'),
      totalCompras: 1890.00,
      estado: 'activo'
    },
    {
      id: 'CLI-003',
      nombre: 'Ana Martínez',
      email: 'ana.martinez@email.com',
      telefono: '302-345-6789',
      direccion: 'Avenida Simón Bolívar #50-20',
      ciudad: 'Valledupar',
      fechaRegistro: new Date('2024-03-10'),
      totalCompras: 3200.75,
      estado: 'activo'
    },
    {
      id: 'CLI-004',
      nombre: 'Carlos Ruiz',
      email: 'carlos.ruiz@email.com',
      telefono: '303-456-7890',
      direccion: 'Calle 30 #25-40',
      ciudad: 'Valledupar',
      fechaRegistro: new Date('2024-04-05'),
      totalCompras: 950.00,
      estado: 'inactivo'
    },
    {
      id: 'CLI-005',
      nombre: 'Laura Silva',
      email: 'laura.silva@email.com',
      telefono: '304-567-8901',
      direccion: 'Carrera 15 #40-30',
      ciudad: 'Valledupar',
      fechaRegistro: new Date('2024-05-12'),
      totalCompras: 1750.25,
      estado: 'activo'
    },
    {
      id: 'CLI-006',
      nombre: 'Roberto Torres',
      email: 'roberto.torres@email.com',
      telefono: '305-678-9012',
      direccion: 'Calle 22 #18-50',
      ciudad: 'Valledupar',
      fechaRegistro: new Date('2024-06-08'),
      totalCompras: 2890.00,
      estado: 'activo'
    }
  ];

  // Variables para el modal y formulario
  showModal = false;
  isEditMode = false;
  searchTerm = '';
  
  nuevoCliente: Cliente = this.getEmptyCliente();

  // Variables para confirmación de eliminación
  showDeleteModal = false;
  clienteToDelete: Cliente | null = null;

  getEmptyCliente(): Cliente {
    return {
      id: '',
      nombre: '',
      email: '',
      telefono: '',
      direccion: '',
      ciudad: '',
      fechaRegistro: new Date(),
      totalCompras: 0,
      estado: 'activo'
    };
  }

  get clientesFiltrados(): Cliente[] {
    if (!this.searchTerm) {
      return this.clientes;
    }
    
    const term = this.searchTerm.toLowerCase();
    return this.clientes.filter(cliente =>
      cliente.nombre.toLowerCase().includes(term) ||
      cliente.email.toLowerCase().includes(term) ||
      cliente.telefono.includes(term) ||
      cliente.ciudad.toLowerCase().includes(term)
    );
  }

  openModal(cliente?: Cliente): void {
    this.showModal = true;
    
    if (cliente) {
      this.isEditMode = true;
      this.nuevoCliente = { ...cliente };
    } else {
      this.isEditMode = false;
      this.nuevoCliente = this.getEmptyCliente();
    }
  }

  closeModal(): void {
    this.showModal = false;
    this.nuevoCliente = this.getEmptyCliente();
    this.isEditMode = false;
  }

  guardarCliente(): void {
    if (this.isEditMode) {
      // Actualizar cliente existente
      const index = this.clientes.findIndex(c => c.id === this.nuevoCliente.id);
      if (index !== -1) {
        this.clientes[index] = { ...this.nuevoCliente };
      }
    } else {
      // Crear nuevo cliente
      const newId = `CLI-${String(this.clientes.length + 1).padStart(3, '0')}`;
      this.nuevoCliente.id = newId;
      this.nuevoCliente.fechaRegistro = new Date();
      this.nuevoCliente.totalCompras = 0;
      
      this.clientes.push({ ...this.nuevoCliente });
    }
    
    this.closeModal();
  }

  openDeleteModal(cliente: Cliente): void {
    this.clienteToDelete = cliente;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.clienteToDelete = null;
  }

  confirmarEliminacion(): void {
    if (this.clienteToDelete) {
      this.clientes = this.clientes.filter(c => c.id !== this.clienteToDelete!.id);
      this.closeDeleteModal();
    }
  }

  getEstadoColor(estado: string): string {
    return estado === 'activo' 
      ? 'bg-green-100 text-green-800' 
      : 'bg-gray-100 text-gray-800';
  }

  getEstadoTexto(estado: string): string {
    return estado === 'activo' ? 'Activo' : 'Inactivo';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
