import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-progress',
  imports: [],
  templateUrl: './progress.html',
  styleUrl: './progress.css',
})
export class Progress {
  progreso = signal(0)

  
  actualizarProgreso($event: Event) {
    const valor = ($event.target as HTMLInputElement).value;
    this.progreso.set(Number(valor));
  }

}
