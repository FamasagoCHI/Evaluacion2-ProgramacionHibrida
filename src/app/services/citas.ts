import { Injectable } from '@angular/core';
import { Cita } from '../models/cita';

@Injectable({
  providedIn: 'root'
})
export class CitasService {

  // Arreglo que almacena las citas disponibles en memoria.
  private citas: Cita[] = [
    {
      id: 1,
      frase: 'El éxito consiste en obtener lo que se desea. La felicidad en disfrutar lo que se obtiene.',
      autor: 'Ralph Waldo Emerson'
    },
    {
      id: 2,
      frase: 'La persona que no arriesga nada, no hace nada, no tiene nada y no es nada.',
      autor: 'Leo Buscaglia'
    },
    {
      id: 3,
      frase: 'No hay caminos para la paz; la paz es el camino.',
      autor: 'Mahatma Gandhi'
    }
  ];

  // Retorna la lista completa de citas almacenadas.
  obtenerCitas(): Cita[] {
    return this.citas;
  }

  // Selecciona y devuelve una cita aleatoria.
  obtenerCitaAleatoria(): Cita {
    const indice = Math.floor(Math.random() * this.citas.length);
    return this.citas[indice];
  }
 
  // Agrega una nueva cita al arreglo.
  agregarCita(frase: string, autor: string): void {
    const nuevaCita: Cita = {
      id: Date.now(),
      frase: frase,
      autor: autor
    };

    this.citas.push(nuevaCita);
  }

  // Elimina una cita según su identificador.
  eliminarCita(id: number): void {
    this.citas = this.citas.filter(cita => cita.id !== id);
  }

}