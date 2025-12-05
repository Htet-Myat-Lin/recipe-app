import { Schema, Document, model, Types } from "mongoose";

export interface IRecipe extends Document {
    userId: Types.ObjectId | string;
    name: string;
    description: string;
    images: Array<string>;
    cuisines: Array<string>;
    mealTypes: Array<string>;
    tags: Array<string>;
    preparationTime: string;
    cookingTime: string;
    readonly createdAt: Date;
    readonly updatedAt: Date;
}

const recipeSchema = new Schema<IRecipe>({
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    name: String,
    description: String,
    images: [String],
    cuisines: [String],
    mealTypes: [String],
    tags: [String],
    preparationTime: String,
    cookingTime: String,
},{
    timestamps: true
})

export const RecipeModel = model<IRecipe>("Recipe", recipeSchema);