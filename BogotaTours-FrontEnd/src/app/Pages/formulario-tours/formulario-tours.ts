import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// Servicio encargado de la comunicación con la API de Tours
import { TourServices } from '../../Services/tour.services';

// Modelos de datos
import { Tour } from '../../Models/Tour';
import { TourListado } from '../../Models/TourListado';

// Módulos de Angular Material usados en el formulario
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-formulario-tours',
  standalone: true,

  // Módulos necesarios para que el formulario funcione correctamente
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './formulario-tours.html',
  styleUrls: ['./formulario-tours.css']
})
export class FormularioTours implements OnInit {

  /**
   * Identificador del tour.
   * - Si vale 0 o no existe → modo CREACIÓN
   * - Si tiene un valor válido → modo EDICIÓN
   */
  idTour: number = 0;

  // Inyección de dependencias necesarias para el funcionamiento del componente
  private tourServicio = inject(TourServices);        // Comunicación con la API
  private activatedRoute = inject(ActivatedRoute);    // Lectura de parámetros en la URL
  private router = inject(Router);                     // Navegación entre vistas
  public formBuild = inject(FormBuilder);              // Construcción del formulario reactivo

  /**
   * Definición del formulario reactivo de Tours.
   * Aquí se define:
   * - La estructura del formulario
   * - Los valores iniciales
   * - Las validaciones de cada campo
   */
  public formTour: FormGroup = this.formBuild.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    precioPersona: [0, [Validators.required, Validators.min(1)]],
  });

  ngOnInit(): void {

    /**
     * Se obtiene el parámetro "id" desde la URL.
     * Esto permite reutilizar el mismo formulario
     * tanto para crear como para editar un tour.
     */
    this.activatedRoute.params.subscribe(params => {

      this.idTour = +params['id'];

      /**
       * Si el id existe y es válido:
       * - El formulario entra en modo EDICIÓN
       * - Se consulta la API para obtener los datos del tour
       * - Se cargan los valores en el formulario
       */
      if (this.idTour !== 0 && !isNaN(this.idTour)) {

        this.tourServicio.obtener(this.idTour).subscribe({
          next: (data: TourListado) => {

            // Se cargan los datos en el formulario
            // patchValue permite asignar solo los campos necesarios
            this.formTour.patchValue({
              nombre: data.nombre,
              descripcion: data.descripcion,
              precioPersona: data.precioPersona
            });
          },
          error: (err) => {
            console.log('Error al cargar el tour:', err.message);
          }
        });

      }
    });

  }

  /**
   * Método principal para guardar el tour.
   * Se utiliza tanto para crear como para editar.
   */
  guardar() {

    // Validación del formulario antes de enviar datos a la API
    if (this.formTour.invalid) {
      console.log("Formulario inválido.");
      this.formTour.markAllAsTouched();
      return;
    }

    /**
     * Construcción del objeto que se enviará a la API.
     * Se extraen los valores directamente desde el formulario.
     */
    const payload: Tour = {
      nombre: this.formTour.value.nombre,
      descripcion: this.formTour.value.descripcion,
      precioPersona: this.formTour.value.precioPersona,

      // Campo adicional por si la API requiere fecha de creación
      fecha: new Date().toISOString()
    };

    /**
     * MODO CREACIÓN:
     * Si el id es 0 o no es un número válido,
     * se crea un nuevo tour.
     */
    if (this.idTour === 0 || isNaN(this.idTour)) {

      this.tourServicio.crear(payload).subscribe({
        next: () => this.router.navigate(['/Tours']),
        error: (err) => console.log('Error al crear el tour:', err.message)
      });

    }
    else {  
      /**
       * MODO EDICIÓN:
       * Se envía el id del tour junto con los nuevos datos
       * para actualizar el registro existente.
       */
      this.tourServicio.editar(this.idTour, payload).subscribe({
        next: () => this.router.navigate(['/Tours']),
        error: (err) => console.log('Error al editar el tour:', err.message)
      });

    }
  }

  /**
   * Regresa al listado de tours sin guardar cambios
   */
  volver() {
    this.router.navigate(['/Tours']);
  }
}
