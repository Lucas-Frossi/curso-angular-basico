import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Produto } from '../modelo/Produto';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  // URL
  private url = 'http://localhost:3000/produtos';

  // Observable reativo
  private listaProdutos = new BehaviorSubject<Produto[]>([]);

  // Observable público
  produtos$ = this.listaProdutos.asObservable();

  constructor(private http: HttpClient) {
    this.carregarProdutos();
  }

  // Carregar produtos
  carregarProdutos() {
    this.http.get<Produto[]>(this.url).subscribe(dados => {
      this.listaProdutos.next(dados);
    });
  }

  // Selecionar
  selecionar() {
    return this.produtos$;
  }

  // Cadastrar
  cadastrar(produto: Produto) {
    return this.http.post<Produto>(this.url, produto);
  }

  // Alterar
  alterar(produto: Produto) {
    return this.http.put<Produto>(`${this.url}/${produto.id}`, produto);
  }

  // Remover
  remover(id: number) {
    return this.http.delete(`${this.url}/${id}`);
  }
}