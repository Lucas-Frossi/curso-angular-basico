import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Produto } from '../modelo/Produto';
import { ProdutoService } from '../servico/produto';

@Component({
  selector: 'app-componente12',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente12.html',
  styleUrl: './componente12.css',
})
export class Componente12 {

  // Vetor
  vetor: Produto[] = []

  // Construtor
  constructor(private servico: ProdutoService) {

  }

  // Inicialização do componente12
  ngOnInit() {
    this.selecionar()
  }

  // Método para selecionar todos os produtos 
  selecionar() {
    this.servico.selecionar().subscribe(retorno => { this.vetor = retorno })
  }
}
