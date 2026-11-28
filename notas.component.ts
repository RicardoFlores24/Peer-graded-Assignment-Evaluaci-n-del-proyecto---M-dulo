import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { Store } from '@ngrx/store';

import { Nota } from '../store/notas.reducer';
import { NotasService } from '../services/notas.service';
import { NotasDbService } from '../services/notas-db.service';
import { ServicioBase } from '../services/servicio-compartido';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-notas',
  templateUrl: './notas.component.html'
})
export class NotasComponent implements OnInit {
  notas$: Observable<Nota[]>;

  formulario = this.formBuilder.group({
    texto: ['', Validators.required]
  });

  mensajeDb = '';

  constructor(
    private formBuilder: FormBuilder,
    private notasService: NotasService,
    private store: Store<{ notas: Nota[] }>,
    private baseDatos: NotasDbService,
    public servicio: ServicioBase,
    private auth: AuthService,
    private router: Router
  ) {
    this.notas$ = this.store.select('notas');
  }

  ngOnInit(): void {
    this.notasService.cargar();
  }

  agregar(): void {
    const texto = this.formulario.value.texto;

    if (texto && texto.trim()) {
      this.notasService.agregar(texto.trim());
      this.formulario.reset();
    }
  }

  verDatosLocales(): void {
    this.baseDatos.obtenerNotas().then(notas => {
      this.mensajeDb = `Notas guardadas en Dexie: ${notas.length}`;
    });
  }

  salir(): void {
    this.auth.cerrarSesion();
    this.router.navigate(['/login']);
  }
}
