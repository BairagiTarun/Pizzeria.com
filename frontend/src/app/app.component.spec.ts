import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AppComponent } from './app.component';
import { CartService } from './services/cart.service';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule
      ],
      providers: [CartService]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
  });

  it('boots app without crashing', () => {
    expect(() => fixture.detectChanges()).not.toThrow();
  });
});
