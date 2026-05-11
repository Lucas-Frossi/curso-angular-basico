import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-componente06',
  imports: [CommonModule],
  templateUrl: './componente06.html',
  styleUrl: './componente06.css',
})
export class Componente06 {

  // Variável contendo uma linguagem (HTML, CSS, JS)
  linguagem: string = 'JS'
}
