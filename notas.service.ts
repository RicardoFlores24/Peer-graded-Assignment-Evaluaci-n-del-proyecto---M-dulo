import { Inject, Injectable } from '@angular/core';
import { Store } from '@ngrx/store';
import { NOTAS_REPOSITORY, NotasRepository } from './notas-repository';
import { NotasDbService } from './notas-db.service';
import { agregarNota, cargarNotas } from '../store/notas.actions';
import { Nota } from '../store/notas.reducer';

@Injectable({
  providedIn: 'root'
})
export class NotasService {
  constructor(
    @Inject(NOTAS_REPOSITORY) private api: NotasRepository,
    private store: Store<{ notas: Nota[] }>,
    private baseDatos: NotasDbService
  ) {
  }

  cargar(): void {
    this.api.obtenerNotas().subscribe({
      next: (notas) => {
        this.store.dispatch(cargarNotas({ notas }));
      },
      error: (error) => console.error('Error al cargar notas', error)
    });
  }

  agregar(texto: string): void {
    this.api.agregarNota(texto).subscribe({
      next: (nota) => {
        this.store.dispatch(agregarNota({ nota }));
        this.baseDatos.guardarNota(nota)
          .catch(error => console.error('Error al guardar en Dexie', error));
      },
      error: (error) => console.error('Error al agregar nota', error)
    });
  }
}
