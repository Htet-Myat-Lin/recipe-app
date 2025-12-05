import { Request, Response, NextFunction } from 'express';
import {asyncHandler} from "../helpers/async-handler";
import {UserServices} from "../services/user-services";
import {UserModel} from "../models/user-model";
import {createJwt} from "../helpers/jwt";

export const signUp = asyncHandler(async (req : Request, res : Response, next: NextFunction) : Promise<void> => {
    const newUser = await UserServices.createUser(req.body);
    const token = createJwt(newUser);
    res.cookie("token", token, {
        maxAge: 3 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: 'none',
        secure: process.env.NODE_ENV === 'production'
    });
    res.status(200).json({
        success: true,
        message: 'User successfully created',
        user: newUser
    });
})

export const signIn = asyncHandler(async (req : Request, res : Response, next: NextFunction) : Promise<any> => {
    const user = await UserServices.getUserByEmail(req.body.email);
    if (!user || !await UserModel.comparePassword(req.body.password, user.password)) return res.status(400).json({
        success: false,
        message: "Invalid email or password"
    })
    const token = createJwt(user);
    res.cookie("token", token, {
        maxAge: 3 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production'
    });
    res.status(200).json({
        success: true,
        message: 'User successfully signed in',
        user
    });
})

export const signOut = asyncHandler(async(req : Request, res : Response, next: NextFunction) : Promise<void> => {
    res.clearCookie('token', {
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production'
    })
    res.json({ success: true, message: 'User successfully logged out' });
})