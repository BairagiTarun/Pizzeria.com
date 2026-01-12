import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderComponent } from './order.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('OrderComponent', () => {
  let fixture: ComponentFixture<OrderComponent>;
  let component: OrderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrderComponent],
      imports: [HttpClientTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(OrderComponent);
    component = fixture.componentInstance;
  });

  it('initializes the component instance', () => {
    expect(component).toBeDefined();
  });

  it('starts with an empty pizza list', () => {
    expect(component.pizzas).toBeDefined();
    expect(component.pizzas.length).toBe(0);
  });

  it('does not throw error during first render', () => {
    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('renders grid container in the template', () => {
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.grid')).toBeTruthy();
  });

  it('exposes a method to select pizza', () => {
    expect(typeof component.selectPizza).toBe('function');
  });
});
