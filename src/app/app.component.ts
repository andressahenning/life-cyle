import { Component, DoCheck, OnInit } from '@angular/core';
import { InputComponent } from './components/input/input.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Item } from './interfaces/i-item';
import { ListaDeCompraService } from './service/lista-de-compra.service';
import { ItemComponent } from './components/item/item.component';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [InputComponent, FontAwesomeModule, NgFor, ItemComponent, NgIf]
})
export class AppComponent implements OnInit, DoCheck {
  title = 'app-lista-de-compras';
  listaDeCompra! : Array<Item>
  itemParaSerEditado!: Item;

  constructor(
    private listaService: ListaDeCompraService
  ) { }

  ngOnInit(): void {
    this.listaService.carregarItens();
    this.listaDeCompra = this.listaService.getListaDeCompra();
  }

  editarItem(item: Item) {
    this.itemParaSerEditado = item;
  }

  deletarItem(id: number){
    const index = this.listaDeCompra.findIndex(
      (item) => item.id === id
    );
    this.listaDeCompra.splice(index, 1);
  }

  limparLista(){
    this.listaDeCompra = [];
  }

  ngDoCheck() {
    this.listaService.atualizarLocalStorage();
  }
}
