import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { Pizza } from '../interfaces/pizza.interface';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {

  pizzas: Pizza[] = [];

  private cartService = inject(CartService);
  private router = inject(Router);

  ngOnInit(): void {
    this.cartService.getPizzas().subscribe({
      next: (data: Pizza[]) => {
        this.pizzas = data;
      },
      error: err => console.error(err)
    });
  }

  selectPizza(pizza: Pizza): void {
    this.cartService.addPizza(pizza);
    this.router.navigate(['/build']);
  }
}