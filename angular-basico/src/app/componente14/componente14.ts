import { Component } from '@angular/core';
import { Componente14Formulario } from "../componente14-formulario/componente14-formulario";
import { Componente14Tabela } from '../componente14-tabela/componente14-tabela';

@Component({
  selector: 'app-componente14',
  imports: [
    Componente14Formulario,
    Componente14Tabela
  ],
  templateUrl: './componente14.html',
  styleUrl: './componente14.css',
})
export class Componente14 {

  // Vetor 
  nomes: string[] = ['Ralf', 'Juliana', 'Maurício', 'Renata']

  // Função para cadastrar nomes
  cadastrar(nome: string) {
    this.nomes.push(nome)
  }
}
