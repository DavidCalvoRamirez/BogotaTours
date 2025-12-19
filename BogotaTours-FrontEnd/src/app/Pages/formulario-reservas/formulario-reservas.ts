import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

// Servicios y modelos del negocio
import { ReservaService } from '../../Services/reserva.services';
import { TourServices } from '../../Services/tour.services';
import { Reserva } from '../../Models/Reserva';
import { ReservaListado } from '../../Models/ReservaListado';
import { TourListado } from '../../Models/TourListado';

// Módulos Angular Material utilizados en el formulario
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
    selector: 'app-formulario-reservas',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatCardModule,
        MatDatepickerModule,
        MatNativeDateModule
    ],
    templateUrl: './formulario-reservas.html',
    styleUrls: ['./formulario-reservas.css']
})
export class FormularioReservas implements OnInit {

    // Identificador de la reserva, tomado desde la URL
    idReserva: number = 0;

    // Lista de tours que se muestra en el select
    listaTours: TourListado[] = [];

    // Fecha mínima permitida en el datepicker
    fechaMinima: Date = new Date;

    // Inyección de servicios
    private reservaServicio = inject(ReservaService);
    private tourServicio = inject(TourServices);
    private activatedRoute = inject(ActivatedRoute);
    private router = inject(Router);
    private fb = inject(FormBuilder);

    /**
     * Definición del formulario reactivo.
     * Aquí se controla:
     * - Validaciones
     * - Valores iniciales
     * - Estructura del formulario
     */
    formReserva: FormGroup = this.fb.group({
        nombre: ['', Validators.required],
        correo: ['', [Validators.required, Validators.email]],
        fechaReserva: [null, Validators.required],
        cantPersonas: [1, [Validators.required, Validators.min(1)]],
        idTour: [null, Validators.required]
    });

    constructor() { }

    ngOnInit(): void {

        // Carga la lista de tours para el select
        this.tourServicio.lista().subscribe({
            next: (data) => this.listaTours = data,
            error: (err) => console.log('Error al cargar tours:', err)
        });

        // Obtiene el parámetro id desde la URL
        this.activatedRoute.params.subscribe(params => {
            this.idReserva = +params['id'] || 0;

            // Si no es creación, se cargan los datos de la reserva
            if (!this.esCreacion()) {
                this.cargarReserva();
            }
        });
    }

    /**
     * Determina si el formulario está en modo creación o edición
     */
    esCreacion(): boolean {
        return this.idReserva === 0 || isNaN(this.idReserva);
    }

    /**
     * Obtiene una reserva existente y carga los datos en el formulario
     * Se usa patchValue para no depender del orden exacto del modelo
     */
    cargarReserva() {
        this.reservaServicio.obtener(this.idReserva).subscribe({
            next: (data: ReservaListado) => {

                this.formReserva.patchValue({
                    nombre: data.nombre,
                    correo: data.correo,
                    fechaReserva: data.fechaReserva ? new Date(data.fechaReserva) : null,
                    cantPersonas: data.cantPersonas,
                    idTour: data.idTour
                });

            },
            error: (err) => console.log('Error al cargar reserva:', err)
        });
    }

    /**
     * Guarda la reserva.
     * El mismo método se usa para crear o editar,
     * dependiendo de si existe o no un id.
     */
    guardar() {

        // Si el formulario es inválido, se marcan los errores
        if (this.formReserva.invalid) {
            this.formReserva.markAllAsTouched();
            return;
        }

        // Conversión de fecha al formato esperado por la API
        const fecha = this.formReserva.value.fechaReserva;
        const fechaISO = fecha ? new Date(fecha).toISOString().split("T")[0] : null;

        // Payload que se envía a la API
        const payload: Reserva = {
            nombre: this.formReserva.value.nombre,
            correo: this.formReserva.value.correo,
            fechaReserva: fechaISO,
            cantPersonas: this.formReserva.value.cantPersonas,
            idTour: this.formReserva.value.idTour
        };

        console.log("Payload enviado ", payload)

        // CREACIÓN
        if (this.esCreacion()) {

            this.reservaServicio.crear(payload).subscribe({
                next: () => this.router.navigate(['/Reservas']),
                error: (err) => {
                    console.log(err);
                    alert('Error al crear reserva');
                }
            });

        } else { // EDICIÓN

            this.reservaServicio.editar(this.idReserva, payload).subscribe({
                next: () => this.router.navigate(['/Reservas']),
                error: (err) => {
                    console.log(err);
                    alert('Error al editar reserva');
                }
            });
        }
    }

    // Regresa al listado de reservas
    volver() {
        this.router.navigate(['/Reservas']);
    }
}
