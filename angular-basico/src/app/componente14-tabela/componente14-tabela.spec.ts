import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Componente14Tabela } from './componente14-tabela';

describe('Componente14Tabela', () => {
  let component: Componente14Tabela;
  let fixture: ComponentFixture<Componente14Tabela>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Componente14Tabela],
    }).compileComponents();

    fixture = TestBed.createComponent(Componente14Tabela);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
