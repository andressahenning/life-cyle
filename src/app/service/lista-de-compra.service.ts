import { Item } from './../interfaces/i-item';
import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ListaDeCompraService {

  private listaDeCompra: Item[] = []

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  carregarItens() {
    if (isPlatformBrowser(this.platformId)) {
      this.listaDeCompra = JSON.parse(localStorage.getItem('itens') || '[]');
    }
  }

  salvarItens() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('itens', JSON.stringify(this.listaDeCompra));
    }
  }

  getListaDeCompra(){
    return this.listaDeCompra;
  }

  criarItem(nomedoItem: string){
    const id = this.listaDeCompra.length + 1;
    const item : Item = {
      id: id,
      nome: nomedoItem,
      data: new Date().toLocaleDateString('pt-BR'),
      comprado: false
    };
    return item;
  }

  adicionarItemNaLista(nomDoItem: string) {
    const item = this.criarItem(nomDoItem);
    this.listaDeCompra.push(item);
    this.salvarItens();
    // this.atualizarLocalStorage();
  }

  editarItemDaLista(itemAntigo: Item, nomeEditadoDoItem: string) {
    const itemEditado : Item = {
      id: itemAntigo.id,
      nome: nomeEditadoDoItem,
      data: new Date().toLocaleDateString('pt-BR'),
      comprado: itemAntigo.comprado
    };
    const id = itemAntigo.id;
    this.listaDeCompra.splice(Number(id)-1, 1, itemEditado);
    this.salvarItens();
    // this.atualizarLocalStorage();
  }

  atualizarLocalStorage(){
    localStorage.setItem('itens', JSON.stringify(this.listaDeCompra));
  }
}
