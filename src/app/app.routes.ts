import { Routes } from '@angular/router';

// Definición de las rutas principales de la aplicación.
// Cada ruta carga una página distinta mediante lazy loading.

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    // Ruta inicial de la aplicación. Redirige automáticamente a la página de inicio.
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    // Página que muestra una cita aleatoria.
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then( m => m.InicioPage)
  },
  {
    // Página utilizada para agregar, listar y eliminar citas.
    path: 'citas',
    loadComponent: () => import('./pages/citas/citas.page').then( m => m.CitasPage)
  },
  {
     // Página utilizada para configurar opciones de la aplicación.
    path: 'configuracion',
    loadComponent: () => import('./pages/configuracion/configuracion.page').then( m => m.ConfiguracionPage)
  },
];
