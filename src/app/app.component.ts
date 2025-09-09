import { Component } from '@angular/core';
import { InputComponent } from './components/input/input.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [InputComponent]
})
export class AppComponent {
  title = 'app-lista-de-compras';

  constructor() { }
}
