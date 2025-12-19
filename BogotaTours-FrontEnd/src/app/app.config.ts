import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';

import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [

    // Maneja errores globales del navegador
    provideBrowserGlobalErrorListeners(),

    // Optimiza la detección de cambios en Angular
    provideZoneChangeDetection({ eventCoalescing: true }),

    // Configuración del sistema de rutas
    provideRouter(routes, withComponentInputBinding()),

    // Habilita HttpClient para toda la aplicación
    // Permite el uso de interceptores si se agregan después
    provideHttpClient(withInterceptorsFromDi())
  ]
};
