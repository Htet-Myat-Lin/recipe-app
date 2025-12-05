import multer, { FileFilterCallback } from "multer";
import { v4 as uuid } from "uuid";
import path from "node:path";
import { Request } from "express";

const storage = multer.diskStorage({
    destination: (req: Request, file: Express.Multer.File, cb) => {
        if (file.fieldname === "recipeImages") {
            cb(null, "src/uploads/recipe-images/");
        } else if (file.fieldname === "profileImages") {
            cb(null, "src/uploads/profile-images/");
        } else {
            cb(new Error("Invalid field name for file upload"), "");
        }
    },
    filename: (req: Request, file: Express.Multer.File, cb) => {
        const fileName = uuid() + path.extname(file.originalname);
        cb(null, fileName);
    }
});

const fileFilter = (
    req: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback
) => {
    const allowTypes = [
        "image/png",
        "image/jpeg",
        "image/gif",
        "image/webp",
        "image/apng"
    ];
    if (!allowTypes.includes(file.mimetype)) {
        return cb(new Error("Only image files are allowed to upload"));
    }
    cb(null, true);
};

export const upload = multer({
    storage,
    fileFilter
});
