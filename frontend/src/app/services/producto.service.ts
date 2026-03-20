import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto.model';

@Injectable({ providedIn: 'root' })
export class ProductoService {
  // url del backend
  private readonly apiUrl = 'http://localhost:3000/api/productos';
  private http = inject(HttpClient);

  // traigo todos
  getAll(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }

  // traigo uno por id
  getById(id: string): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/${id}`);
  }

  // creo uno nuevo
  create(producto: Omit<Producto, '_id'>): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, producto);
  }

  // actualizo
  update(id: string, producto: Omit<Producto, '_id'>): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiUrl}/${id}`, producto);
  }

  // elimino
  delete(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }
}
