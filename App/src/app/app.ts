import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
   protected readonly ficha = signal(2994283);
  protected readonly programa = signal('ADSO');
  protected readonly nombre = signal('Juan Sebastian');
  protected readonly telefono = signal('3147556717');
}
