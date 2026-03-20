import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductoService } from './services/producto.service';
import { Producto } from './models/producto.model';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private productoService = inject(ProductoService);

  productos = signal<Producto[]>([]);
  loading = signal(false);
  error = signal('');
  successMsg = signal('');

  // estado del formulario
  showForm = signal(false);
  editingId = signal<string | null>(null);
  form: Omit<Producto, '_id'> = this.emptyForm();

  // cargo los productos al iniciar
  ngOnInit(): void {
    this.loadProductos();
  }

  loadProductos(): void {
    this.loading.set(true);
    this.productoService.getAll().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Error al cargar los productos. Verifica que el backend esté corriendo.');
        this.loading.set(false);
        console.error(err);
      }
    });
  }

  // abro el formulario para crear
  openCreate(): void {
    this.editingId.set(null);
    this.form = this.emptyForm();
    this.showForm.set(true);
    this.error.set('');
    this.successMsg.set('');
  }

  // abro el formulario para editar con los datos del producto
  openEdit(producto: Producto): void {
    this.editingId.set(producto._id!);
    this.form = {
      nombre: producto.nombre,
      precio: producto.precio,
      cantidad: producto.cantidad,
      categoria: producto.categoria
    };
    this.showForm.set(true);
    this.error.set('');
    this.successMsg.set('');
  }

  // cierro y reseteo el formulario
  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.form = this.emptyForm();
  }

  // envío el formulario, si tiene id es edición sino es creación
  submitForm(): void {
    const id = this.editingId();
    if (id) {
      this.productoService.update(id, this.form).subscribe({
        next: () => {
          this.successMsg.set('Producto actualizado correctamente.');
          this.cancelForm();
          this.loadProductos();
        },
        error: (err) => {
          this.error.set('Error al actualizar el producto.');
          console.error(err);
        }
      });
    } else {
      this.productoService.create(this.form).subscribe({
        next: () => {
          this.successMsg.set('Producto creado correctamente.');
          this.cancelForm();
          this.loadProductos();
        },
        error: (err) => {
          this.error.set('Error al crear el producto.');
          console.error(err);
        }
      });
    }
  }

  // elimino el producto
  deleteProducto(id: string): void {
    if (!confirm('¿Estás seguro de eliminar este producto?')) return;
    this.productoService.delete(id).subscribe({
      next: () => {
        this.successMsg.set('Producto eliminado correctamente.');
        this.loadProductos();
      },
      error: (err) => {
        this.error.set('Error al eliminar el producto.');
        console.error(err);
      }
    });
  }

  // formulario vacío
  private emptyForm(): Omit<Producto, '_id'> {
    return { nombre: '', precio: 0, cantidad: 0, categoria: '' };
  }
}
