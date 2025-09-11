import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { ListaDeCompraService } from '@app/service/lista-de-compra.service';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css'],
  imports: [FormsModule]
})
export class InputComponent implements OnInit {
  valorItem!: string;

  constructor(
    private listaService : ListaDeCompraService
  ) {}

  ngOnInit(): void { }

  adicionarItem() {
    this.listaService.adicionarItemNaLista(this.valorItem);
    this.limparCampo();
  }

  limparCampo() {
    this.valorItem = '';
  }
}