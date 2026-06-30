import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Preferences } from '@capacitor/preferences';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonToggle,
  IonButton
} from '@ionic/angular/standalone';

// Página encargada de administrar las preferencias de la aplicación.
// Permite guardar la configuración utilizando el plugin Preferences.
@Component({
  selector: 'app-configuracion',
  templateUrl: './configuracion.page.html',
  styleUrls: ['./configuracion.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonLabel,
    IonToggle,
    IonButton
  ]
})
export class ConfiguracionPage {

  // Variable que almacena si el usuario permite eliminar citas desde la página Inicio.
  // Variable que almacena la preferencia del usuario.
  permitirEliminarInicio: boolean = false;

  // Constructor de la página.
  constructor() {}

  // Guarda la configuración seleccionada por el usuario utilizando Preferences.
  async ngOnInit() {
    await this.cargarConfiguracion();
  }

  // Carga la configuración almacenada previamente.
  async cargarConfiguracion() {

    const { value } = await Preferences.get({
      key: 'permitirEliminarInicio'
    });

    if (value !== null) {
      this.permitirEliminarInicio = JSON.parse(value);
    }

  }

  // Guarda la configuración seleccionada por el usuario.
  async guardarConfiguracion() {

    await Preferences.set({
      key: 'permitirEliminarInicio',
      value: JSON.stringify(this.permitirEliminarInicio)
    });

    alert('Configuración guardada correctamente.');

  }

}