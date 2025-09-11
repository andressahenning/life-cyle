import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { Item } from '@app/interfaces/i-item';
import { ListaDeCompraService } from '@app/service/lista-de-compra.service';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css'],
  imports: [FormsModule]
})
export class InputComponent implements OnInit, OnChanges {
  @Input() itemASerEditado!: Item;
  editando = false;
  textoBtn = 'Salvar item';
  
  valorItem!: string;

  constructor(
    private listaService : ListaDeCompraService
  ) {}

  ngOnInit(): void { }

  ngOnChanges(changes: SimpleChanges) {
    if(!changes['itemASerEditado'].firstChange){
      this.editando = true;
      this.textoBtn = 'Editar item';
      this.valorItem = this.itemASerEditado?.nome;
    }
  }

  adicionarItem() {
    this.listaService.adicionarItemNaLista(this.valorItem);
    this.limparCampo();
  }

  limparCampo() {
    this.valorItem = '';
  }

  editarItem(){
    this.listaService.editarItemDaLista(this.itemASerEditado, this.valorItem);
    this.limparCampo();
    this.editando = false;
    this.textoBtn = "Salvar item";
  }
}