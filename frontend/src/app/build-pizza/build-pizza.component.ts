import { Component, OnInit, inject } from '@angular/core';
import { CartService } from '../services/cart.service';
import { IngredientItem } from '../interfaces/ingredients.interface';
import { SelectedIngredient } from '../interfaces/cart.interface';

@Component({
  selector: 'app-build-pizza',
  templateUrl: './build-pizza.component.html',
  styleUrls: ['./build-pizza.component.css']
})
export class BuildPizzaComponent implements OnInit {

  ingredients: IngredientItem[] = [];
  cur: SelectedIngredient[] = [];
  total = 0;

  private cartService = inject(CartService);

  ngOnInit(): void {
    this.cartService.getIngredients().subscribe({
      next: (data: IngredientItem[]) => {
        this.ingredients = data;
      },
      error: err => console.error(err)
    });
  }

  toggle(item: IngredientItem, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;

    if (checked) {
      this.cur.push({
        name: item.tname,
        price: item.price,
        quantity: 1
      });
      this.total += item.price;
    } else {
      this.cur = this.cur.filter(t => t.name !== item.tname);
      this.total -= item.price;
    }
  }

  buildPizza(): void {
    if (this.cur.length === 0) return;

    this.cartService.buildPizza(this.cur);
    this.cur = [];
    this.total = 0;
  }
  isChecked():boolean{
    if(this.cur.length===0) return true;
    return false;
  }
  isPizzaSelected():boolean{
  const n=this.cartService.getPizzaCart().length
    return n===0;
  }
}