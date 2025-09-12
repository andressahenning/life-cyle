import { Component, OnInit, Input, OnChanges, Output, EventEmitter, OnDestroy } from '@angular/core';
import { Item } from '@app/interfaces/i-item';
import { NgIf } from '@angular/common';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css'],
  imports: [FontAwesomeModule, NgIf]
})
export class ItemComponent implements OnInit, OnChanges, OnDestroy {
  @Input() item!: Item;
  @Output() emitirItemParaEditar = new EventEmitter();
  @Output() emitirIdParaDeletar = new EventEmitter();

  faTrash = faTrash; 
  faPen = faPen;

  constructor(
    private library: FaIconLibrary,
  ) { 
    library.addIcons(faPen, faTrash); 
  }

  ngOnInit(): void {

  }
  
  ngOnChanges(): void {
       
  }

  editarItem() {
    this.emitirItemParaEditar.emit(this.item);
  }

  checarItem() {
    if(this.item.comprado == true){
      this.item.comprado = false;
    }else{
      this.item.comprado = true;
    }
  }

  deletarItem() {
    console.log('Testando deletarItem')
    this.emitirIdParaDeletar.emit(this.item.id);
  }

  ngOnDestroy() {
    console.log('Done!')
  }
}