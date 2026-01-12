import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BuildPizzaComponent } from './build-pizza.component';
import { CartService } from '../services/cart.service';

describe('BuildPizzaComponent', () => {
  let fixture: ComponentFixture<BuildPizzaComponent>;
  let component: BuildPizzaComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BuildPizzaComponent],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [CartService]
    }).compileComponents();

    fixture = TestBed.createComponent(BuildPizzaComponent);
    component = fixture.componentInstance;
  });

  it('creates the component', () => {
    expect(component).toBeDefined();
  });

  it('does not crash on initial render', () => {
    expect(() => fixture.detectChanges()).not.toThrow();
  });

  it('starts with empty ingredients list', () => {
    expect(component.ingredients).toBeDefined();
    expect(component.ingredients.length).toBe(0);
  });

  it('initial total is zero', () => {
    expect(component.total).toBe(0);
  });

  it('exposes pizza selection check method', () => {
    expect(typeof component.isPizzaSelected).toBe('function');
  });

  it('prevents build action when no ingredient is selected', () => {
    expect(component.isChecked()).toBeTrue();
  });

  it('renders message paragraph when ingredients exist', () => {
    component.ingredients = [
      { tname: 'Cheese', price: 50, image: '' } as any
    ];

    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const msg = element.querySelector('.msg');

    expect(msg).toBeTruthy();
  });
});
