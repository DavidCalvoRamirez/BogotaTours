import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { ListaTours } from './Pages/lista-tours/lista-tours';
import { FormularioTours } from './Pages/formulario-tours/formulario-tours';
import { ListaReservas } from './Pages/lista-reservas/lista-reservas';
import { FormularioReservas } from './Pages/formulario-reservas/formulario-reservas';

export const routes: Routes = [

    // Ruta principal: página de inicio
    { path: '', component: Home },

    // ===================== TOURS =====================
    { path: 'Tours', component: ListaTours },
    { path: 'Tours/Crear', component: FormularioTours },
    { path: 'Tours/Editar/:id', component: FormularioTours },

    // ===================== RESERVAS =====================
    { path: 'Reservas', component: ListaReservas },
    { path: 'Reservas/Crear', component: FormularioReservas },
    { path: 'Reservas/Editar/:id', component: FormularioReservas }
];
