import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Produto } from '../modelo/Produto';
import { ProdutoService } from '../servico/produto';
import { Observable } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-componente12',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './componente12.html',
  styleUrl: './componente12.css',
})
export class Componente12 {

  // Observable
  vetor$: Observable<Produto[]>;

  // Controle dos botões
  btnCadastrar: boolean = true;

  // Formulário
  formulario = new FormGroup({
    id: new FormControl(''),
    nome: new FormControl(''),
    valor: new FormControl(null),
  });

  // Construtor
  constructor(private servico: ProdutoService) {

    // Observable vindo do BehaviorSubject
    this.vetor$ = this.servico.selecionar();
  }

  // Inicialização
  ngOnInit() {

    // Carregar produtos
    this.servico.carregarProdutos();
  }

  // Cadastrar
  cadastrar() {

    this.servico.cadastrar(this.formulario.value as Produto).subscribe(() => {

      // Atualizar lista
      this.servico.carregarProdutos();

      // Limpar formulário
      this.formulario.reset();
    });
  }

  // Selecionar produto
  selecionarProduto(produto: Produto) {

    this.formulario.setValue({
      id: produto.id,
      nome: produto.nome,
      valor: produto.valor
    });

    // Alterar visibilidade dos botões
    this.btnCadastrar = false;
  }

  // Alterar
  alterar() {

    this.servico.alterar(this.formulario.value as Produto).subscribe(() => {

      // Atualizar lista
      this.servico.carregarProdutos();

      // Limpar formulário
      this.formulario.reset();

      // Alterar visibilidade dos botões
      this.btnCadastrar = true;
    });
  }

  // Remover
  remover() {

    const id = Number(this.formulario.value.id);

    this.servico.remover(id).subscribe(() => {

      // Atualizar lista
      this.servico.carregarProdutos();

      // Limpar formulário
      this.formulario.reset();

      // Alterar visibilidade dos botões
      this.btnCadastrar = true;
    });
  }

  // Cancelar
  cancelar() {

    // Limpar formulário
    this.formulario.reset();

    // Alterar visibilidade dos botões
    this.btnCadastrar = true;
  }
}