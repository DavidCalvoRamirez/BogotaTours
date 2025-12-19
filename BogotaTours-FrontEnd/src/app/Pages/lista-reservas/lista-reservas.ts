import { DialogoConfirmacion } from './../../Dialogs/Dialogo-Confirmacion/dialogo-confirmacion';
import { Router } from '@angular/router';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { MatSortModule } from '@angular/material/sort';

import { ReservaService } from '../../Services/reserva.services';
import { ReservaListado } from '../../Models/ReservaListado';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
    selector: 'app-lista-reservas',
    standalone: true,
    imports: [
        MatButtonModule,
        MatIconModule,
        MatCardModule,
        MatTableModule,
        CommonModule,
        MatSortModule
    ],
    templateUrl: './lista-reservas.html',
    styleUrls: ['./lista-reservas.css']
})
export class ListaReservas implements OnInit {

    // Servicio que se comunica con la API de Reservas
    private reservaServicio = inject(ReservaService);

    // Router para navegación
    private router = inject(Router);

    // Lista que se muestra en la tabla
    public listaReservas: ReservaListado[] = [];

    // Columnas que Angular Material va a renderizar
    displayedColumns: string[] = [
        'nombre',
        'correo',
        'cantPersonas',
        'fechaReserva',
        'nombreTour',
        'Accion'
    ];

    constructor() { }

    // Se ejecuta automáticamente al cargar el componente
    ngOnInit(): void {
        this.obtenerReservas();
    }

    // Regresa al Home
    Home(): void {
        this.router.navigate(['/']);
    }

    // Consulta todas las reservas a la API
    obtenerReservas() {
        this.reservaServicio.getAll().subscribe({
            next: (data) => {
                // Se cargan los datos en la tabla
                this.listaReservas = data;
                console.log('Reservas cargadas:', this.listaReservas);
            },
            error: (err) => {
                console.error('Error cargando reservas:', err);
                alert('Hubo un error al cargar las reservas.');
            }
        });
    }

    // Navega al formulario en modo edición
    editarReserva(id: number) {
        this.router.navigate(['/Reservas/Editar', id]);
    }

    // Navega al formulario en modo creación
    crearReserva() {
        this.router.navigate(['/Reservas/Crear']);
    }

    // Servicios para diálogo y notificaciones
    dialog = inject(MatDialog);
    snackBar = inject(MatSnackBar);

    // Eliminación con confirmación
    eliminarReserva(id: number): void {

        // Se abre un diálogo de confirmación reutilizable
        const dialogRef = this.dialog.open(DialogoConfirmacion, {
            width: '400px',
            data: {
                titulo: 'Eliminar reserva',
                mensaje: '¿Está seguro de que desea eliminar esta reserva?'
            }
        });

        // Se espera la respuesta del usuario
        dialogRef.afterClosed().subscribe(confirmado => {

            // Si el usuario cancela, no se hace nada
            if (!confirmado) return;

            // Si confirma, se llama al backend
            this.reservaServicio.eliminar(id).subscribe({
                next: () => {

                    // Notificación visual de éxito
                    this.snackBar.open(
                        'Reserva eliminada correctamente',
                        'Cerrar',
                        {
                            duration: 3000,
                            horizontalPosition: 'right',
                            verticalPosition: 'top'
                        }
                    );

                    // Se recarga la lista
                    this.obtenerReservas();
                },
                error: err => {
                    console.error(err);
                }
            });

        });
    }
}
