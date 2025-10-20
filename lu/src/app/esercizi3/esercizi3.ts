import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-esercizi3',
  imports: [CommonModule,FormsModule],
  templateUrl: './esercizi3.html',
  styleUrl: './esercizi3.css'
})
export class Esercizi3 {
    studenti = [
      {nome: "jaco", voto:5},
      {nome: "fede", voto:6},
      {nome: "giacomo", voto:8}
    ]
    
    nome = '';
    voto: any;

    aggiungi() {
      if(this.nome && this.voto && this.voto >= 0 && this.voto <= 10) {
        this.studenti.push({ nome: this.nome, voto: Number(this.voto) });
        this.nome = '';
        this.voto = '';
      }
      else {
        alert("Inserisci nome e voto validi");
      }
    }

    rimuovi(index: number) {
      this.studenti.splice(index, 1);
    }
}

