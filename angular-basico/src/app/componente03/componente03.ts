import { Component } from '@angular/core';

@Component({
  selector: 'app-componente03',
  imports: [],
  templateUrl: './componente03.html',
  styleUrl: './componente03.css',
})
export class Componente03 {

  // Variável de imagem
  imagem: string = 'dia.jpg'

  // Função para alterar a imagem
  alterarImagem() {
    if (this.imagem === 'dia.jpg') {
      this.imagem = 'noite.jpg'
    } else {
      this.imagem = 'dia.jpg'
    }
  }
}
