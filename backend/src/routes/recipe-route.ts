import { Router } from 'express';
import {createRecipe, deleteRecipe, getAllRecipes, getRecipeById} from "../controllers/recipe-controller";
import {validateRecipe} from "../middleware/validate-recipe";
import {upload} from "../middleware/upload";
import {requireAuth} from "../middleware/auth";

const router = Router();

router.route("/")
    .get(getAllRecipes)
    .post(requireAuth, upload.array("recipeImages", 5), validateRecipe, createRecipe);

router.route("/:recipeId")
    .get(getRecipeById)
    .delete(requireAuth, deleteRecipe);

export default router;