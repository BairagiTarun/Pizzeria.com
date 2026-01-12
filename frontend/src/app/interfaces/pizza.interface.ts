export interface Ingredient {
  id: number;
  iname: string;
}

export interface Topping {
  id: number;
  tname: string;
  price: number;
}

export interface Pizza {
  _id: string;
  id: number;
  type: 'veg' | 'nonveg';
  price: number;
  name: string;
  image: string;
  description: string;
  ingredients: Ingredient[];
  topping: Topping[];
}