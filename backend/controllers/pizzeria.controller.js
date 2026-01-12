import mongoose from "mongoose";
import {
  getPizzas,
  getPizza,
  getIngredients,
  getIngredient
} from "../models/pizzeria.model.js";

const { ObjectId } = mongoose.Types;


export const fetchPizzas = async (_req, res) => {
  try {
    const pizzas = await getPizzas();

    if (!pizzas || pizzas.length === 0) {
      return res.status(404).json({ message: "No pizzas found" });
    }

    res.status(200).json(pizzas);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch pizzas",
      error: error.message
    });
  }
};

export const fetchPizzaById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Pizza id is required" });
  }

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid pizza id" });
  }

  try {
    const pizza = await getPizza(id);

    if (!pizza) {
      return res.status(404).json({ message: "Pizza not found" });
    }

    res.status(200).json(pizza);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch pizza",
      error: error.message
    });
  }
};


export const fetchIngredients = async (_req, res) => {
  try {
    const ingredients = await getIngredients();

    if (!ingredients || ingredients.length === 0) {
      return res.status(404).json({ message: "No ingredients found" });
    }

    res.status(200).json(ingredients);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch ingredients",
      error: error.message
    });
  }
};

export const fetchIngredientById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Ingredient id is required" });
  }

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid ingredient id" });
  }

  try {
    const ingredient = await getIngredient(id);

    if (!ingredient) {
      return res.status(404).json({ message: "Ingredient not found" });
    }

    res.status(200).json(ingredient);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch ingredient",
      error: error.message
    });
  }
};
