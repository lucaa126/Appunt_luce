import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Esercizio1 } from './esercizio1/esercizio1';
import { Esercizi2 } from './esercizi2/esercizi2';
import { Esercizi3 } from './esercizi3/esercizi3';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Esercizio1,Esercizi2,Esercizi3],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lu');
}
