import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Preferences } from '@capacitor/preferences';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonButtons
} from '@ionic/angular/standalone';

import { RouterModule } from '@angular/router';

import { Cita } from '../../models/cita';
import { CitasService } from '../../services/citas';
import { CitaComponent } from '../../components/cita/cita.component';

// Página principal de la aplicación.
// Su función es mostrar una cita aleatoria cada vez que el usuario ingresa.

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonButtons,
    CitaComponent
  ]
})
export class InicioPage implements OnInit {

  // Variable que almacena la cita aleatoria que se mostrará al usuario.
  citaAleatoria!: Cita;

  // Indica si debe mostrarse el botón para eliminar citas.
mostrarBotonEliminar: boolean = false;

  // Inyección del servicio encargado de administrar las citas.
  constructor(private citasService: CitasService) {}

  // Se ejecuta al cargar la página por primera vez.
  async ngOnInit() {
  await this.cargarConfiguracion();
  this.cargarCitaAleatoria();
}

  // Se ejecuta cada vez que el usuario vuelve a esta página.
  async ionViewWillEnter() {
  await this.cargarConfiguracion();
  this.cargarCitaAleatoria();
}
 // Recupera la configuración guardada para saber si se permite eliminar desde Inicio.
async cargarConfiguracion() {
  const { value } = await Preferences.get({
    key: 'permitirEliminarInicio'
  });

  if (value !== null) {
    this.mostrarBotonEliminar = JSON.parse(value);
  }
} 

  // Obtiene una cita aleatoria desde el servicio para mostrarla en pantalla.
  cargarCitaAleatoria() {
    this.citaAleatoria = this.citasService.obtenerCitaAleatoria();
  }

}