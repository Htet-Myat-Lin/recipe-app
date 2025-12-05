import { body, validationResult } from "express-validator";
import {Request, Response,NextFunction} from "express";
import fs from "node:fs"

export const validateRecipe = [
    body("name")
        .exists().withMessage("Name is required")
        .trim().escape(),

    body("description")
        .exists().withMessage("Description is required")
        .trim().escape(),

    body("cuisines")
        .exists().withMessage("Cuisine is required")
        .trim().escape(),

    body("mealTypes")
        .exists().withMessage("Meal Type is required")
        .trim().escape(),

    body("tags")
        .exists().withMessage("Tag is required")
        .trim().escape(),

    body("preparationTime")
        .exists().withMessage("Preparation Time is required")
        .trim().escape(),

    body("cookingTime")
        .exists().withMessage("Cooking Time is required")
        .trim().escape(),

    (req: Request, res: Response, next: NextFunction) => {
        const errors = validationResult(req);
        const files = req.files as Express.Multer.File[];
        if(!files || files.length === 0) {
            return res.status(400).json({ success: false, message: "At least one image is required" });
        }
        if(!errors.isEmpty()) {
            // deleting image files when errors occurred
            if(files){
                files.forEach(file => {
                    if(fs.existsSync(file.path)){
                        fs.unlink(file.path, (err) => {
                            if(err) console.log(err);
                        });
                    }
                })
            }

            return res.status(400).json({ success: "false", message: errors.array().map(err=> err.msg)[0]})
        }
        next()
    }
]