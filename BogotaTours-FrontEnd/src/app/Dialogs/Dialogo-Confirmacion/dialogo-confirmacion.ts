import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  // Selector que se usa cuando este componente se abre como diálogo
  selector: 'app-dialogo-confirmacion',

  // Componente standalone: no depende de un módulo tradicional
  standalone: true,

  // Módulos necesarios para que el diálogo funcione correctamente
  imports: [CommonModule, MatDialogModule, MatButtonModule],

  // Plantilla HTML del diálogo
  templateUrl: './dialogo-confirmacion.html',

  // Estilos del diálogo
  styleUrl: './dialogo-confirmacion.css',
})
export class DialogoConfirmacion {

  // Referencia al diálogo actual.
  // Sirve para cerrarlo y enviar un resultado al componente que lo abrió.
  dialogoRef = inject(MatDialogRef<DialogoConfirmacion>)

  // Datos que el componente padre envía al abrir el diálogo.
  // Normalmente contiene textos dinámicos como título y mensaje.
  data = inject(MAT_DIALOG_DATA) as { titulo: string; mensaje: string }

  // Se ejecuta cuando el usuario confirma la acción (por ejemplo, eliminar)
  confirmar(): void {
    // Se cierra el diálogo y se devuelve "true"
    // El componente que abrió el diálogo sabrá que el usuario confirmó
    this.dialogoRef.close(true);
  }

  // Se ejecuta cuando el usuario cancela la acción
  cancelar(): void {
    // Se cierra el diálogo y se devuelve "false"
    this.dialogoRef.close(false);
  }
}
