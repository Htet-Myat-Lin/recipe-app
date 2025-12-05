import {Request, Response, NextFunction} from "express";
import {asyncHandler} from "../helpers/async-handler";
import {verifyJwt} from "../helpers/jwt";
import {UserServices} from "../services/user-services";
import {IUser} from "../models/user-model";

export interface IAuthRequest extends Request {
    user?: IUser;
}

export const requireAuth = asyncHandler(async (req: IAuthRequest, res: Response, next: NextFunction) => {
    const { token }  = req.cookies
    if (!token) return res.status(401).json({ success: false, message: "Please login first" });
    const decoded = verifyJwt(token);
    const user = await UserServices.getUserById(decoded.id)
    if (!user) return res.status(401).json({ success: false, message: "Invalid Token" });
    req.user  = user
    next()
})