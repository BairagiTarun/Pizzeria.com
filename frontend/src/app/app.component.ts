import { Component, inject } from '@angular/core';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  private service = inject(CartService);

  title = 'Pizzeria';

  get order() {
    return this.service.getPizzaCart();
  }
}