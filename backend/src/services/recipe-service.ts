import {IRecipe, RecipeModel} from "../models/recipe-model";
import {IFilters} from "../controllers/recipe-controller";

type RecipeResult = {
    recipes: IRecipe[];
    totalCount: number;
    totalPage: number;
}

export class RecipeService {
    static createRecipe(recipeData: IRecipe): Promise<IRecipe> {
        return RecipeModel.create(recipeData)
    }

    static async getAllRecipe(filters: IFilters): Promise<RecipeResult> {
        let { page, limit, search, sort } = filters;
        page = page || 1;
        limit = limit || 9;
        const skip = limit * (page - 1);

        let filtering: any = {}
        let sorting: any = {}
        if (search) {
            const searchTerm = new RegExp(search, "i");
            filtering = {
                $or: [
                    { name: { $regex: searchTerm } },
                    { description: { $regex: searchTerm } },
                    { tags: { $elemMatch: { $regex: searchTerm } }},
                    { cuisines: { $elemMatch: { $regex: searchTerm } } },
                    { mealTypes: { $elemMatch: { $regex: searchTerm } } },
                    { preparationTime: { $regex: searchTerm } },
                    { cookingTime: { $regex: searchTerm } }
                ]
            }
        }

        if (sort) {
            if (sort === "latest"){
                sorting = { createdAt: -1 };
            } else if (sort === "oldest") {
                sorting = { createdAt: 1 };
            }
        } else {
            sorting = { name: 1 };
        }

        const recipesQuery = RecipeModel.find(filtering)
            .skip(skip)
            .limit(limit)
            .populate({ path: "userId", select: "_id username" })
            .sort(sorting)

        const countQuery = RecipeModel.countDocuments(filtering);

        const [recipes, totalCount] = await Promise.all([recipesQuery.exec(), countQuery.exec()]);

        const totalPage = Math.ceil(totalCount / limit);

        return {
            recipes,
            totalCount,
            totalPage
        }
    }

    static async getRecipeById(recipeId: string): Promise<IRecipe | null> {
        return RecipeModel.findById(recipeId)
            .populate({ path: "userId", select: "_id username" })
    }

    static async getRecipeByUserId(userId: string): Promise<IRecipe[]> {
        return RecipeModel.find({ userId })
    }

    static async deleteRecipe(recipeId: string): Promise<any> {
        return RecipeModel.findByIdAndDelete(recipeId)
    }
}