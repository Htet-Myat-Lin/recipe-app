import {body, Result, ValidationError, validationResult} from 'express-validator'
import {UserServices} from "../services/user-services";
import { Request, Response, NextFunction } from 'express';

export const validateUser = [
    body('username')
        .exists().withMessage('Username is required')
        .isLength({min:3, max:50}).withMessage('Username must be at least 3 characters')
        .trim()
        .escape(),

    body('email')
        .exists().withMessage('Email is required')
        .isEmail().withMessage('Email is invalid')
        .custom( async(value) => {
            if(await UserServices.getUserByEmail(value)) throw new Error('User already exists')
            return true
        })
        .trim()
        .escape(),

    body('password')
        .exists().withMessage('Password is required')
        .isLength({min: 6, max: 20}).withMessage('Password must be between 6 and 20 characters long')
        .matches(/\d/).withMessage('Password must contain at least one number')
        .matches(/[A-Z]/).withMessage('Password must contain at least one uppercase letter')
        .matches(/[a-z]/).withMessage('Password must contain at least one lowercase letter')
        .matches(/[!@#$%^&*]/).withMessage('Password must contain at least one special character (!@#$%^&*)')
        .trim()
        .escape(),

    body('confirmPassword')
        .exists().withMessage('Confirm Password is required')
        .custom((value, {req}) => {
            if(value !== req.body.password) throw new Error('Passwords do not match')
            return true
        }),

    (req:Request, res:Response, next:NextFunction) => {
        const errors = validationResult(req)
        if(!errors.isEmpty()) return res.status(400).json({ success: "false", message: errors.array().map(err=> err.msg)[0]})
        next()
    }
]