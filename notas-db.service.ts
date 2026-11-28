import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Nota } from '../store/notas.reducer';

@Injectable({
  providedIn: 'root'
})
export class NotasDbService extends Dexie {
  notas!: Table<Nota, number>;

  constructor() {
    super('NotasDB');
    this.version(1).stores({
      notas: 'id, texto'
    });
  }

  guardarNota(nota: Nota): Promise<number> {
    return this.notas.put(nota);
  }

  obtenerNotas(): Promise<Nota[]> {
    return this.notas.toArray();
  }
}
