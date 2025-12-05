import {asyncHandler} from "../helpers/async-handler";
import {Request,Response,NextFunction} from "express";
import {RecipeService} from "../services/recipe-service";
import fs from "node:fs";
import {IAuthRequest} from "../middleware/auth";

export interface IFilters {
    page: number;
    limit: number;
    search?: string;
    sort?: string;
    mealType?: string;
}

export const createRecipe = asyncHandler(async (req: IAuthRequest, res: Response, next: NextFunction) => {
    const files = req.files as Express.Multer.File[];
    const images = files.map((file) => `/uploads/recipe-images/${file.filename}`);
    const newRecipe = await RecipeService.createRecipe({ ...req.body, images, userId: req.user?._id });
    res.status(201).json({ success: true, message: "Recipe created successfully.", recipe: newRecipe });
})

export const getAllRecipes = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const filters = req.query as unknown as IFilters;
    const { recipes, totalCount, totalPage } = await RecipeService.getAllRecipe(filters);
    res.status(200).json({
        success: true,
        message: "Recipes found successfully.",
        recipes,
        totalCount,
        totalPage,
        currentPage: Number(filters.page)
    })
})

export const getRecipeById = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const recipe = await RecipeService.getRecipeById(req.params.recipeId);
    res.status(200).json({success: true, message: "Recipe found successfully.", recipe});
})

export const deleteRecipe = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const recipe = await RecipeService.getRecipeById(req.params.recipeId);
    if (!recipe) return res.status(404).json({ success: false, message: "Recipe not found" });
    await RecipeService.deleteRecipe(req.params.recipeId)

    // deleting images of deleted recipe
    const images = recipe.images as Array<String>
    images.forEach((image) => {
        const imagePath = `src/${image}`;
        fs.unlink(imagePath, (err) => {
            if (err) console.log(err);
        })
    })

    res.status(200).json({ success: true, message: "Recipe deleted" });
})