import { Injectable } from '@angular/core';

@Injectable()
export class ServicioBase {
  mensaje(): string {
    return 'Servicio compartido funcionando';
  }
}

@Injectable()
export class ServicioConcreto extends ServicioBase {
  override mensaje(): string {
    return 'Servicio concreto conectado mediante useExisting';
  }
}
