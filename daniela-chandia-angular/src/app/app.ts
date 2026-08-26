import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  //ahi dentro trabajamos la logica
  declaramos: string = "declaramos 4 variables"
  nombre: string = "daniela"
  edad: number = 19
  ciudad: string = "cipolletti"
  
  activo: boolean = true

  estaDestacado: boolean = false;

  toggle() {
    this.activo = !this.activo;
  }

  toggleDestacado(): void {
    this.estaDestacado = !this.estaDestacado
  }

}
