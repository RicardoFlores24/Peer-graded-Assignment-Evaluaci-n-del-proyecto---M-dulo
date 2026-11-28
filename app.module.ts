import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { NotasComponent } from './notas/notas.component';
import { SesionGuard } from './services/sesion.guard';
import { notasReducer } from './store/notas.reducer';
import { API_URL, APP_CONFIG } from './config/app.config';
import { NOTAS_REPOSITORY, ApiNotasRepository } from './services/notas-repository';
import { ServicioBase, ServicioConcreto } from './services/servicio-compartido';

const rutas: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'notas', component: NotasComponent, canActivate: [SesionGuard] },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    NotasComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    RouterModule.forRoot(rutas),
    StoreModule.forRoot({ notas: notasReducer })
  ],
  providers: [
    { provide: API_URL, useValue: APP_CONFIG.apiUrl },
    { provide: NOTAS_REPOSITORY, useClass: ApiNotasRepository },
    ServicioConcreto,
    { provide: ServicioBase, useExisting: ServicioConcreto }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
