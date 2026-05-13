import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente14-formulario',
  imports: [FormsModule],
  templateUrl: './componente14-formulario.html',
  styleUrl: './componente14-formulario.css',
})
export class Componente14Formulario {

  // Variável para armazenar o nome informado
  nome: string = ''

  @Output() funcao = new EventEmitter<string>()

  // Função de cadastro do componente de formulario
  cadastrarNome() {
    this.funcao.emit(this.nome)
  }
}
