import { createAction, props } from '@ngrx/store';
import { Nota } from './notas.reducer';

export const cargarNotas = createAction(
  '[Notas] Cargar notas',
  props<{ notas: Nota[] }>()
);

export const agregarNota = createAction(
  '[Notas] Agregar nota',
  props<{ nota: Nota }>()
);
