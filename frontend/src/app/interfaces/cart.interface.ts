export interface SelectedIngredient {
  name: string;
  price: number;
  quantity: number;
}
export interface SelectedPizza {
  key: string;
  img: string;
  name: string;
  price: number;
  basePrice: number;
  toppings: SelectedIngredient[];
  quantity: number;
  type: 'veg' | 'nonveg';
  custom: boolean;
}