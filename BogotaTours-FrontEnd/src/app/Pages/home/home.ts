import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-home',

  // Standalone component: no necesita estar declarado en un módulo
  standalone: true,

  // Módulos de Angular Material usados en la vista
  imports: [MatCardModule, MatButtonModule, MatIconModule],

  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  // Router permite navegar entre páginas sin recargar el sitio
  constructor(private router: Router) {}

  // Método genérico para navegar a cualquier ruta
  // Se usa cuando el usuario hace clic en una tarjeta o botón
  goTo(ruta: string) {
    // Ejemplo: goTo('Tours') → /Tours
    this.router.navigate([`/${ruta}`]);
  }
}
