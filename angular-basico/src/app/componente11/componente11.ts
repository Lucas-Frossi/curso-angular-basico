import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MediaPipe } from '../pipe/media-pipe';

@Component({
  selector: 'app-componente11',
  imports: [
    CommonModule,
    MediaPipe
  ],
  templateUrl: './componente11.html',
  styleUrl: './componente11.css',
})
export class Componente11 {

  // Texto
  nome: string = 'Lucas';

  // Objeto
  obj: any = { 'nome': 'Lucas', 'idade': 19 }

  // Vetor de objetos 
  alunos: any = [
    { 'nome': 'Felipe', 'nota01': 8, 'nota02': 7 },
    { 'nome': 'Carlos', 'nota01': 9, 'nota02': 10 },
    { 'nome': 'Arthur', 'nota01': 8, 'nota02': 9 },
    { 'nome': 'Lucas', 'nota01': 10, 'nota02': 10 }
  ]
}
