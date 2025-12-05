import { IUser } from "../models/user-model";
import jwt, {JwtPayload, SignOptions} from "jsonwebtoken";
import type ms from "ms"

export const createJwt = (user: IUser) => {
    const signOptions: SignOptions = {
        expiresIn: process.env.JWT_EXPIRES as ms.StringValue
    };
    return jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, signOptions);
}

export const verifyJwt = (token: string | any)  => {
    return jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload
}