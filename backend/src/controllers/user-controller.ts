import {IAuthRequest} from "../middleware/auth";
import {Response} from "express";

export const getUser= async(req: IAuthRequest, res: Response) => {
    const user = req.user
    res.status(200).json({ success: true, user, message: "User fetched" });
}