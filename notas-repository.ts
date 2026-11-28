import { Inject, Injectable, InjectionToken } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Nota } from '../store/notas.reducer';
import { API_URL } from '../config/app.config';

export interface NotasRepository {
  obtenerNotas(): Observable<Nota[]>;
  agregarNota(texto: string): Observable<Nota>;
}

export const NOTAS_REPOSITORY =
  new InjectionToken<NotasRepository>('NOTAS_REPOSITORY');

@Injectable()
export class ApiNotasRepository implements NotasRepository {
  constructor(
    private http: HttpClient,
    @Inject(API_URL) private apiUrl: string
  ) {
  }

  obtenerNotas(): Observable<Nota[]> {
    return this.http.get<Nota[]>(`${this.apiUrl}/notas`);
  }

  agregarNota(texto: string): Observable<Nota> {
    return this.http.post<Nota>(`${this.apiUrl}/notas`, { texto });
  }
}
