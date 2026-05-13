import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-componente14-tabela',
  imports: [CommonModule],
  templateUrl: './componente14-tabela.html',
  styleUrl: './componente14-tabela.css',
})
export class Componente14Tabela {

  @Input() vetor:string[] = []
}
