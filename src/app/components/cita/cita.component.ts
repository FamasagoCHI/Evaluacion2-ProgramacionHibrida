import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonItem,
  IonLabel,
  IonButton,
  IonIcon
} from '@ionic/angular/standalone';

import { Cita } from '../../models/cita';

// Componente reutilizable encargado de mostrar una cita.
// Además permite emitir un evento para eliminarla cuando corresponda.
@Component({
  selector: 'app-cita',
  templateUrl: './cita.component.html',
  styleUrls: ['./cita.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon
  ]
})
export class CitaComponent {
  // Recibe la información de la cita desde el componente padre.
  @Input() cita!: Cita;

  // Indica si debe mostrarse el botón para eliminar la cita.
  @Input() mostrarBotonEliminar: boolean = true;

  // Envía el identificador de la cita al componente padre cuando se elimina. 
  @Output() eliminar = new EventEmitter<number>();

  // Método que emite el evento de eliminación.
  eliminarCita() {
    this.eliminar.emit(this.cita.id);
  }

}