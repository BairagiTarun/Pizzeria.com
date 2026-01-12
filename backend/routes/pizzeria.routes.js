import express from "express";
import {
  fetchPizzas,
  fetchPizzaById,
  fetchIngredients,
  fetchIngredientById
} from "../controllers/pizzeria.controller.js";

const router = express.Router();

router.get("/getPizzas", fetchPizzas);
router.get("/getPizza/:id", fetchPizzaById);

router.get("/getIngredients", fetchIngredients);
router.get("/getIngredient/:id", fetchIngredientById);

export default router;
