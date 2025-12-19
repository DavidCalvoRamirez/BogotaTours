import { Tour } from '../Models/Tour';
import { TourListado } from '../Models/TourListado';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../Settings/app.settings';
import { Observable } from 'rxjs';

@Injectable({
  // providedIn: 'root' hace que este servicio esté disponible
  // en toda la aplicación sin necesidad de declararlo en módulos
  providedIn: 'root',
})
export class TourServices {

  // HttpClient es el servicio de Angular que permite comunicarse con la API
  // Se inyecta usando la función inject (forma moderna de Angular)
  private http = inject(HttpClient);

  // URL base del controlador Tour en la API
  // Se construye usando appsettings para no "quemar" la URL en el código
  // Ejemplo final: http://localhost:5290/api/Tour
  private apiUrl: string = appsettings.apiUrl + "Tour";

  constructor() { }

  // =====================================================
  // MÉTODO: lista
  // FUNCIÓN: Obtener todos los tours registrados
  // =====================================================
  lista(): Observable<TourListado[]> {
    // Se realiza una petición GET al endpoint /api/Tour
    // El backend devuelve una lista de tours
    // Observable permite manejar la respuesta de forma asíncrona
    return this.http.get<TourListado[]>(this.apiUrl);
  }

  // =====================================================
  // MÉTODO: obtener
  // FUNCIÓN: Obtener un tour específico por su ID
  // =====================================================
  obtener(id: number): Observable<TourListado> {
    // Se envía el ID en la URL
    // Ejemplo: /api/Tour/3
    // Se usa principalmente cuando se va a editar un tour
    return this.http.get<TourListado>(`${this.apiUrl}/${id}`);
  }

  // =====================================================
  // MÉTODO: crear
  // FUNCIÓN: Crear un nuevo tour
  // =====================================================
  crear(objeto: Tour): Observable<any> {
    // Se envía el objeto Tour al backend mediante POST
    // El backend valida y guarda el tour en la base de datos
    return this.http.post(this.apiUrl, objeto);
  }

  // =====================================================
  // MÉTODO: editar
  // FUNCIÓN: Actualizar un tour existente
  // =====================================================
  editar(id: number, objeto: Tour): Observable<any> {
    // PUT se utiliza para actualizar información existente
    // El ID viaja en la URL y los nuevos datos en el body
    return this.http.put(`${this.apiUrl}/${id}`, objeto);
  }

  // =====================================================
  // MÉTODO: eliminar
  // FUNCIÓN: Eliminar un tour por su ID
  // =====================================================
  eliminar(id: number): Observable<any> {
    // Se envía una petición DELETE al backend
    // El backend se encarga de eliminar el registro
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
