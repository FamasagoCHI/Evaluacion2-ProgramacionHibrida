import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';

@Injectable({
  providedIn: 'root'
})
export class SqliteService {

  // Variables utilizadas para administrar la conexión con SQLite.
  private sqlite: SQLiteConnection;
  private db!: SQLiteDBConnection;

  // Constructor que crea la conexión con el plugin SQLite.
  constructor() {
    this.sqlite = new SQLiteConnection(CapacitorSQLite);
  }

  // Inicializa la base de datos y crea la tabla de citas si aún no existe.
  async inicializarBD() {

    this.db = await this.sqlite.createConnection(
      'citasdb',
      false,
      'no-encryption',
      1,
      false
    );

    await this.db.open();

    await this.db.execute(`
      CREATE TABLE IF NOT EXISTS citas(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        frase TEXT NOT NULL,
        autor TEXT NOT NULL
      );
    `);

    console.log('Base de datos creada');
  }

  // Inserta una nueva cita en la base de datos.
  async agregarCita(frase: string, autor: string) {

    await this.db.run(
      'INSERT INTO citas (frase, autor) VALUES (?,?)',
      [frase, autor]
    );

  }

  // Obtiene todas las citas almacenadas en la base de datos.
  async obtenerCitas() {

    const resultado = await this.db.query(
      'SELECT * FROM citas'
    );

    return resultado.values ?? [];
  }

  // Elimina una cita según su identificador.
  async eliminarCita(id:number){

    await this.db.run(
      'DELETE FROM citas WHERE id=?',
      [id]
    );

  }

}