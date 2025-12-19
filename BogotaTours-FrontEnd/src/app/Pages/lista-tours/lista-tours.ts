import { Router } from '@angular/router';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { TourServices } from '../../Services/tour.services';
import { TourListado } from '../../Models/TourListado';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { DialogoConfirmacion } from './../../Dialogs/Dialogo-Confirmacion/dialogo-confirmacion';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-lista-tours',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatCardModule, MatTableModule, CommonModule],
  templateUrl: './lista-tours.html',
  styleUrls: ['./lista-tours.css']
})
export class ListaTours {

  // Servicio que maneja la comunicación con la API de Tours
  private tourServicio = inject(TourServices);

  // Router para redirecciones
  private router = inject(Router);

  // Lista que se muestra en la tabla
  public listaTour: TourListado[] = [];

  // Columnas visibles en la tabla
  public displayedColumns: string[] = [
    'nombre',
    'descripcion',
    'precioPersona',
    'Accion'
  ];

  constructor() {
    // Se cargan los tours al iniciar el componente
    this.obtenerTours();
  }

  Home(): void {
    this.router.navigate(['/']);
  }

  // Obtiene todos los tours desde la API
  obtenerTours() {
    this.tourServicio.lista().subscribe({
      next: (data: TourListado[]) => this.listaTour = data,
      error: (err) => console.error('Error cargando tours:', err)
    });
  }

  // Navega al formulario de edición
  editarTour(id: number) {
    this.router.navigate(['/Tours/Editar', id]);
  }

  // Navega al formulario de creación
  crearTour() {
    this.router.navigate(['/Tours/Crear']);
  }

  dialog = inject(MatDialog);
  snackBar = inject(MatSnackBar);

  // Eliminación con confirmación
  eliminarTour(id: number): void {

    const dialogRef = this.dialog.open(DialogoConfirmacion, {
      width: '400px',
      data: {
        titulo: 'Eliminar tour',
        mensaje: '¿Está seguro de que desea eliminar este tour?'
      }
    });

    dialogRef.afterClosed().subscribe(confirmado => {

      if (!confirmado) return;

      this.tourServicio.eliminar(id).subscribe({
        next: () => {

          // Notificación visual
          this.snackBar.open(
            'Tour eliminado correctamente',
            'Cerrar',
            {
              duration: 3000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            }
          );

          // Se recarga la lista
          this.obtenerTours();
        },
        error: err => {
          console.error(err);
        }
      });

    });
  }
}
