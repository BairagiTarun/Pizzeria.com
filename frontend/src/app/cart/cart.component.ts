import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart.service';
import { SelectedPizza } from '../interfaces/cart.interface';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  orderPlaced = false;

  private cartService = inject(CartService);

  payNow(): void {
    this.orderPlaced = true;
    this.cartService.cartClear();
  }

  cartPizzas(): SelectedPizza[] {
    return this.cartService.getPizzaCart();
  }

  cartIngredients() {
    return this.cartService.getIngredientCart();
  }

  subtotal(): number {
    return this.cartService.getPizzaTotal();
  }

  ingredientTotal(): number {
    return this.cartService.getIngredientTotal();
  }

  total(): number {
    return this.subtotal() + this.ingredientTotal();
  }

  increase(pizza: SelectedPizza): void {
    this.cartService.increasePizza(pizza);
  }

  decrease(pizza: SelectedPizza): void {
    this.cartService.removePizza(pizza);
  }

  delete(index: number): void {
    this.cartService.deleteFromCart(index);
  }

  clearCart(): void {
    this.orderPlaced = false;
    this.cartService.cartClear();
  }
}