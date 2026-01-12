import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CartComponent } from './cart.component';
import { CartService } from '../services/cart.service';
import { SelectedPizza } from '../interfaces/cart.interface';

describe('CartComponent', () => {
  let fixture: ComponentFixture<CartComponent>;
  let component: CartComponent;
  let cartService: CartService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CartComponent],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [CartService]
    }).compileComponents();

    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
    cartService = TestBed.inject(CartService);
  });

  it('creates component safely', () => {
    expect(component).toBeDefined();
  });

  it('does not crash on render', () => {
    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('subtotal returns number', () => {
    expect(component.subtotal()).toBeGreaterThanOrEqual(0);
  });

  it('total returns number', () => {
    expect(component.total()).toBeGreaterThanOrEqual(0);
  });

  it('sets orderPlaced to true and clears cart on payNow', () => {
    spyOn(cartService, 'cartClear');
    component.payNow();
    expect(component.orderPlaced).toBeTrue();
    expect(cartService.cartClear).toHaveBeenCalled();
  });

  it('fetches cart pizzas from service', () => {
    const mockPizzas = [{ key: '1' }] as SelectedPizza[];
    spyOn(cartService, 'getPizzaCart').and.returnValue(mockPizzas);
    expect(component.cartPizzas()).toBe(mockPizzas);
  });

  it('fetches cart ingredients from service', () => {
    const mockIngredients = [{ name: 'Cheese' }] as any;
    spyOn(cartService, 'getIngredientCart').and.returnValue(mockIngredients);
    expect(component.cartIngredients()).toBe(mockIngredients);
  });

  it('fetches ingredient total from service', () => {
    spyOn(cartService, 'getIngredientTotal').and.returnValue(50);
    expect(component.ingredientTotal()).toBe(50);
  });

  it('calls increasePizza on service when increase is called', () => {
    const pizza = { key: '1' } as SelectedPizza;
    spyOn(cartService, 'increasePizza');
    component.increase(pizza);
    expect(cartService.increasePizza).toHaveBeenCalledWith(pizza);
  });

  it('calls removePizza on service when decrease is called', () => {
    const pizza = { key: '1' } as SelectedPizza;
    spyOn(cartService, 'removePizza');
    component.decrease(pizza);
    expect(cartService.removePizza).toHaveBeenCalledWith(pizza);
  });

  it('calls deleteFromCart on service when delete is called', () => {
    spyOn(cartService, 'deleteFromCart');
    component.delete(1);
    expect(cartService.deleteFromCart).toHaveBeenCalledWith(1);
  });

  it('resets orderPlaced and clears cart on clearCart', () => {
    component.orderPlaced = true;
    spyOn(cartService, 'cartClear');
    component.clearCart();
    expect(component.orderPlaced).toBeFalse();
    expect(cartService.cartClear).toHaveBeenCalled();
  });
});
