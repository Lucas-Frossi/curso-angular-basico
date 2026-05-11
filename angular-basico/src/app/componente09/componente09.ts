import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente09',
  imports: [FormsModule],
  templateUrl: './componente09.html',
  styleUrl: './componente09.css',
})
export class Componente09 {

  // Variável de manipulação do formulário
  nome: string = ''
  cidade: string = ''
}
