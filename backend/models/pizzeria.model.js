import mongoose from "../config/database.js";

const { ObjectId } = mongoose.Types;

const pizzas = () => mongoose.connection.collection("Pizzas");
const ingredients = () => mongoose.connection.collection("Ingredients");

export const getPizzas = async () => {
  return pizzas().find({}).toArray();
};

export const getPizza = async (pizzaId) => {
  if (!ObjectId.isValid(pizzaId)) {
    throw new Error("Invalid pizza id");
  }

  const pizza = await pizzas().findOne({
    _id: new ObjectId(pizzaId),
  });

  if (!pizza) {
    throw new Error("Pizza not found");
  }

  return pizza;
};

export const getIngredients = async () => {
  return ingredients().find({}).toArray();
};

export const getIngredient = async (ingredientId) => {
  if (!ObjectId.isValid(ingredientId)) {
    throw new Error("Invalid ingredient id");
  }

  return ingredients().findOne({
    _id: new ObjectId(ingredientId),
  });
};
