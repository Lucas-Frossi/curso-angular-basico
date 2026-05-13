import { Component } from '@angular/core';

@Component({
  selector: 'app-componente16',
  imports: [],
  templateUrl: './componente16.html',
  styleUrl: './componente16.css',
})
export class Componente16 {

  // Variável nome
  nome:string = 'Ralf'

  // Variável média
  media:number = 0

  // Funcção para calcular a média
  calculo(n1:number, n2:number){
    return(n1 + n2) / 2
  }
}
