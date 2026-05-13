import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Componente14Formulario } from './componente14-formulario';

describe('Componente14Formulario', () => {
  let component: Componente14Formulario;
  let fixture: ComponentFixture<Componente14Formulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Componente14Formulario],
    }).compileComponents();

    fixture = TestBed.createComponent(Componente14Formulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
