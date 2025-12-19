import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Reserva } from '../Models/Reserva';
import { ReservaListado } from '../Models/ReservaListado';

@Injectable({ providedIn: 'root' })
export class ReservaService {

  // URL base del controlador Reserva en la API
  // Desde aquí se construyen todas las peticiones HTTP
  private reservaURL = 'http://localhost:5290/api/Reserva';
      
  // HttpClient es el encargado de hacer las peticiones HTTP
  private http = inject(HttpClient);

  // =====================================================
  // MÉTODO: getAll
  // FUNCIÓN: Obtener todas las reservas
  // =====================================================
  getAll(): Observable<ReservaListado[]> {
    // Hace un GET a la API y devuelve un Observable
    // Angular se suscribe a este observable para recibir los datos
    return this.http.get<ReservaListado[]>(this.reservaURL);
  }

  // =====================================================
  // MÉTODO: obtener
  // FUNCIÓN: Obtener una reserva específica por ID
  // =====================================================
  obtener(id: number): Observable<ReservaListado> {
    // Se construye la URL con el ID de la reserva
    // Ejemplo: /api/Reserva/5
    return this.http.get<ReservaListado>(`${this.reservaURL}/${id}`);
  }

  // =====================================================
  // MÉTODO: crear
  // FUNCIÓN: Crear una nueva reserva
  // =====================================================
  crear(objeto: Reserva): Observable<any> {
    // Se envía el objeto Reserva al backend mediante POST
    // El backend se encarga de guardarlo en la base de datos
    return this.http.post(this.reservaURL, objeto);
  }

  // =====================================================
  // MÉTODO: editar
  // FUNCIÓN: Actualizar una reserva existente
  // =====================================================
  editar(id: number, objeto: Reserva): Observable<any> {
    // PUT se usa para modificar datos existentes
    // El ID viaja en la URL, los datos nuevos en el body
    return this.http.put(`${this.reservaURL}/${id}`, objeto);
  }

  // =====================================================
  // MÉTODO: eliminar
  // FUNCIÓN: Eliminar una reserva
  // =====================================================
  eliminar(id: number): Observable<any> {
    // DELETE elimina la reserva indicada por el ID
    return this.http.delete(`${this.reservaURL}/${id}`);
  }
}
