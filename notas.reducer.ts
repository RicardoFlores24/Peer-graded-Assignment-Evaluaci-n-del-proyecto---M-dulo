import { createReducer, on } from '@ngrx/store';
import { agregarNota, cargarNotas } from './notas.actions';

export interface Nota {
  id: number;
  texto: string;
}

export const estadoInicial: Nota[] = [];

export const notasReducer = createReducer(
  estadoInicial,

  on(cargarNotas, (state, { notas }) => notas),

  on(agregarNota, (state, { nota }) => [...state, nota])
);
