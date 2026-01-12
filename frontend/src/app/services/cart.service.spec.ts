import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController
} from '@angular/common/http/testing';
import { CartService } from './cart.service';
import { Pizza } from '../interfaces/pizza.interface';
import { SelectedPizza, SelectedIngredient } from '../interfaces/cart.interface';
import { IngredientItem } from '../interfaces/ingredients.interface';

describe('CartService', () => {
  let service: CartService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CartService]
    });

    service = TestBed.inject(CartService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('creates service instance', () => {
    expect(service).toBeDefined();
  });

  it('fetches pizzas list', () => {
    const mock: Pizza[] = [
      { _id: '1', name: 'Margherita', price: 200 } as Pizza
    ];

    service.getPizzas().subscribe(data => {
      expect(data.length).toBe(1);
      expect(data[0].name).toBe('Margherita');
    });

    const req = httpMock.expectOne(
      'http://localhost:5000/api/getPizzas'
    );
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('adds pizza to cart after API response', () => {
    const apiPizza: Pizza = {
      _id: 'p1',
      name: 'Farmhouse',
      price: 300,
      image: '',
      type: 'veg'
    } as Pizza;

    service.addPizza(apiPizza);

    const req = httpMock.expectOne(
      'http://localhost:5000/api/getPizza/p1'
    );
    req.flush(apiPizza);

    const cart = service.getPizzaCart();
    expect(cart.length).toBe(1);
    expect(cart[0].name).toBe('Farmhouse');
    expect(cart[0].quantity).toBe(1);
  });

  it('returns last added pizza as current pizza', () => {
    const pizza: SelectedPizza = {
      key: 'k1',
      name: 'Test',
      img: '',
      price: 100,
      basePrice: 100,
      toppings: [],
      quantity: 1,
      type: 'veg',
      custom: false
    };

    service.pizzaCart.push(pizza);

    expect(service.getCurrentPizza()?.key).toBe('k1');
  });

  it('builds custom pizza and updates price & ingredients', () => {
    const pizza: SelectedPizza = {
      key: 'k1',
      name: 'Custom',
      img: '',
      price: 200,
      basePrice: 200,
      toppings: [],
      quantity: 1,
      type: 'veg',
      custom: false
    };

    service.pizzaCart.push(pizza);

    const toppings: SelectedIngredient[] = [
      { name: 'Cheese', price: 50 } as SelectedIngredient,
      { name: 'Olives', price: 30 } as SelectedIngredient
    ];

    service.buildPizza(toppings);

    expect(pizza.custom).toBeTrue();
    expect(pizza.price).toBe(280);
    expect(service.getIngredientCart().length).toBe(2);
  });

  it('increases pizza quantity and ingredient quantities together', () => {
    const pizza: SelectedPizza = {
      key: 'k1',
      name: 'Custom',
      img: '',
      price: 280,
      basePrice: 200,
      toppings: [{ name: 'Cheese', price: 50 } as SelectedIngredient],
      quantity: 1,
      type: 'veg',
      custom: true
    };

    service.pizzaCart.push(pizza);
    service.ingredientsCart.push({
      name: 'Cheese',
      price: 50,
      quantity: 1,
      pizzaKey: 'k1'
    });

    service.increasePizza(pizza);

    expect(pizza.quantity).toBe(2);
    expect(service.ingredientsCart[0].quantity).toBe(2);
  });

  it('removes pizza and its ingredients when quantity reaches zero', () => {
    const pizza: SelectedPizza = {
      key: 'k1',
      name: 'Test',
      img: '',
      price: 100,
      basePrice: 100,
      toppings: [{ name: 'Cheese', price: 50 } as SelectedIngredient],
      quantity: 1,
      type: 'veg',
      custom: true
    };

    service.pizzaCart.push(pizza);
    service.ingredientsCart.push({
      name: 'Cheese',
      price: 50,
      quantity: 1,
      pizzaKey: 'k1'
    });

    service.removePizza(pizza);

    expect(service.getPizzaCart().length).toBe(0);
    expect(service.getIngredientCart().length).toBe(0);
  });

  it('calculates total pizza price', () => {
    service.pizzaCart.push({
      key: 'k1',
      name: 'A',
      img: '',
      price: 150,
      basePrice: 150,
      toppings: [],
      quantity: 2,
      type: 'veg',
      custom: false
    });

    expect(service.getPizzaTotal()).toBe(300);
  });

  it('calculates total ingredient price', () => {
    service.ingredientsCart.push({
      name: 'Cheese',
      price: 40,
      quantity: 3,
      pizzaKey: 'k1'
    });

    expect(service.getIngredientTotal()).toBe(120);
  });

  it('clears entire cart', () => {
    service.pizzaCart.push({} as SelectedPizza);
    service.ingredientsCart.push({} as any);

    service.cartClear();

    expect(service.getPizzaCart().length).toBe(0);
    expect(service.getIngredientCart().length).toBe(0);
  });

  it('deletes pizza by index and removes linked ingredients', () => {
    service.pizzaCart.push({
      key: 'k1',
      name: 'Test',
      img: '',
      price: 100,
      basePrice: 100,
      toppings: [],
      quantity: 1,
      type: 'veg',
      custom: false
    });

    service.ingredientsCart.push({
      name: 'Cheese',
      price: 50,
      quantity: 1,
      pizzaKey: 'k1'
    });

    service.deleteFromCart(0);

    expect(service.getPizzaCart().length).toBe(0);
    expect(service.getIngredientCart().length).toBe(0);
  });

 it('fetches ingredients list', () => {
  const mockIngredients: IngredientItem[] = [
    {
      _id: "695e8dbe5fe877d01deed518",
      id: 1,
      tname: 'Cheese',
      price: 50,
      image: 'img.jpg'
    }
  ];

  service.getIngredients().subscribe(data => {
    expect(data.length).toBe(1);
    expect(data[0].tname).toBe('Cheese');
  });

  const req = httpMock.expectOne(
    'http://localhost:5000/api/getIngredients'
  );
  expect(req.request.method).toBe('GET');
  req.flush(mockIngredients);
});


  it('fetches a single pizza by id', () => {
    const mockPizza: Pizza = {
      _id: '1',
      name: 'Margherita',
      price: 200
    } as Pizza;

    service.getPizzaById('1').subscribe(data => {
      expect(data.name).toBe('Margherita');
    });

    const req = httpMock.expectOne(
      'http://localhost:5000/api/getPizza/1'
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockPizza);
  });

  it('does nothing if deleting from cart with invalid index', () => {
    service.pizzaCart = [];
    service.deleteFromCart(0);
    expect(service.pizzaCart.length).toBe(0);
  });
});
