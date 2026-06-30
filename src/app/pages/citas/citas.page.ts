import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular/standalone';

import { Cita } from '../../models/cita';
import { CitasService } from '../../services/citas';
import { SqliteService } from '../../services/sqlite';
import { CitaComponent } from '../../components/cita/cita.component';

// Página encargada de administrar las citas.
// Permite agregar, visualizar y eliminar citas utilizando servicios y SQLite.
@Component({
  selector: 'app-citas',
  templateUrl: './citas.page.html',
  styleUrls: ['./citas.page.scss'],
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
    IonInput,
    IonButton,
    IonList,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    CitaComponent
  ]
})
export class CitasPage implements OnInit {

  // Arreglo que almacena todas las citas disponibles.
  citas: Cita[] = [];

  // Variable utilizada para ingresar la frase.
  frase: string = '';

  // Variable utilizada para ingresar el autor de la cita.
  autor: string = '';

  // Variable utilizada para mostrar mensajes de validación.
  mensajeError: string = '';

  // Constructor que inyecta los servicios necesarios para trabajar con citas y SQLite.
  constructor(
  private citasService: CitasService,
  private sqliteService: SqliteService
) {}

  // Inicializa la base de datos y carga las citas almacenadas.
  async ngOnInit() {
  await this.sqliteService.inicializarBD();
  this.cargarCitas();

}

  // Obtiene todas las citas almacenadas y las muestra en pantalla.
  cargarCitas() {
  this.citas = this.citasService.obtenerCitas();

}

  // Valida los datos ingresados y agrega una nueva cita.
  async agregarCita() {
    this.mensajeError = '';

    if (this.frase.trim().length === 0 || this.autor.trim().length === 0) {
      this.mensajeError = 'La frase y el autor son obligatorios.';
      return;
    }

    if (this.frase.trim().length < 5) {
      this.mensajeError = 'La frase debe tener al menos 5 caracteres.';
      return;
    }

    if (this.autor.trim().length < 2) {
      this.mensajeError = 'El autor debe tener al menos 2 caracteres.';
      return;
    }

    this.citasService.agregarCita(this.frase, this.autor);
    //await this.sqliteService.agregarCita(this.frase, this.autor);

    this.frase = '';
    this.autor = '';
    this.cargarCitas();
  }

  // Elimina la cita seleccionada y actualiza la lista.
  async eliminarCita(id: number) {
  this.citasService.eliminarCita(id);
  //await this.sqliteService.eliminarCita(id);
  this.cargarCitas();
}

}