import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Pizza } from '../interfaces/pizza.interface';
import { IngredientItem } from '../interfaces/ingredients.interface';
import {
  SelectedPizza,
  SelectedIngredient
} from '../interfaces/cart.interface';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly BASE_URL = 'http://localhost:5000/api';
  private http = inject(HttpClient);

  pizzaCart: SelectedPizza[] = [];
  ingredientsCart: (SelectedIngredient & { pizzaKey: string })[] = [];

  getPizzas() {
    return this.http.get<Pizza[]>(`${this.BASE_URL}/getPizzas`);
  }

  getPizzaById(id: string) {
    return this.http.get<Pizza>(`${this.BASE_URL}/getPizza/${id}`);
  }

  getIngredients() {
    return this.http.get<IngredientItem[]>(`${this.BASE_URL}/getIngredients`);
  }

  addPizza(pizza: Pizza): void {
    this.getPizzaById(pizza._id).subscribe({
      next: data => {
        const cartItem: SelectedPizza = {
          key: crypto.randomUUID(),
          img: data.image,
          name: data.name,
          price: data.price,
          basePrice: data.price,
          toppings: [],
          quantity: 1,
          type: data.type,
          custom: false
        };
        this.pizzaCart.push(cartItem);
      },
      error: err => console.error(err)
    });
  }

  getCurrentPizza(): SelectedPizza | undefined {
    return this.pizzaCart[this.pizzaCart.length - 1];
  }

  buildPizza(toppings: SelectedIngredient[]): void {
    const pizza = this.getCurrentPizza();
    if (!pizza || toppings.length === 0) return;

    if (pizza.custom) {
      this.removeIngredientsOfPizza(pizza);
    }

    const toppingTotal = toppings.reduce(
      (sum, t) => sum + t.price,
      0
    );

    pizza.toppings = toppings;
    pizza.price = pizza.basePrice + toppingTotal;
    pizza.custom = true;

    toppings.forEach(t =>
      this.addIngredientForPizza(pizza, t)
    );
  }

  private addIngredientForPizza(
    pizza: SelectedPizza,
    topping: SelectedIngredient
  ): void {
    const existing = this.ingredientsCart.find(
      i => i.name === topping.name && i.pizzaKey === pizza.key
    );

    if (existing) {
      existing.quantity++;
    } else {
      this.ingredientsCart.push({
        ...topping,
        quantity: 1,
        pizzaKey: pizza.key
      });
    }
  }

  increasePizza(selected: SelectedPizza): void {
    const pizza = this.pizzaCart.find(p => p.key === selected.key);
    if (!pizza) return;

    pizza.quantity++;

    if (pizza.custom) {
      pizza.toppings.forEach(t =>
        this.addIngredientForPizza(pizza, t)
      );
    }
  }

  removePizza(selected: SelectedPizza): void {
    const pizza = this.pizzaCart.find(p => p.key === selected.key);
    if (!pizza) return;

    pizza.quantity--;

    if (pizza.custom) {
      pizza.toppings.forEach(t => {
        const ing = this.ingredientsCart.find(
          i => i.name === t.name && i.pizzaKey === pizza.key
        );
        if (ing) {
          ing.quantity--;
          if (ing.quantity === 0) {
            this.ingredientsCart =
              this.ingredientsCart.filter(i => i !== ing);
          }
        }
      });
    }

    if (pizza.quantity <= 0) {
      this.deletePizzaByKey(pizza.key);
    }
  }

  private deletePizzaByKey(key: string): void {
    this.ingredientsCart =
      this.ingredientsCart.filter(i => i.pizzaKey !== key);

    this.pizzaCart =
      this.pizzaCart.filter(p => p.key !== key);
  }

  private removeIngredientsOfPizza(pizza: SelectedPizza): void {
    this.ingredientsCart =
      this.ingredientsCart.filter(i => i.pizzaKey !== pizza.key);
  }

  getPizzaTotal(): number {
    return this.pizzaCart.reduce(
      (t, p) => t + p.price * p.quantity,
      0
    );
  }

  getIngredientTotal(): number {
    return this.ingredientsCart.reduce(
      (t, i) => t + i.price * i.quantity,
      0
    );
  }

  cartClear(): void {
    this.pizzaCart = [];
    this.ingredientsCart = [];
  }
getPizzaCart(): SelectedPizza[] {
  return this.pizzaCart;
}

getIngredientCart(): (SelectedIngredient & { pizzaKey: string })[] {
  return this.ingredientsCart;
}
deleteFromCart(index: number): void {
  const pizza = this.pizzaCart[index];
  if (!pizza) return;

  this.removeIngredientsOfPizza(pizza);
  this.pizzaCart.splice(index, 1);
}

}