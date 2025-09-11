import { Component, OnInit, Input, OnChanges } from '@angular/core';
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
export class ItemComponent implements OnInit, OnChanges {
  @Input() item!: Item;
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
}