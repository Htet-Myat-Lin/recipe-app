import {IUser, UserModel} from "../models/user-model";

export class UserServices{
    static async createUser(userData : IUser) : Promise<IUser> {
        return UserModel.create(userData);
    }
    static async getUserByEmail(email : string) : Promise<IUser | null> {
        return UserModel.findOne({email});
    }
    static async getUserById(useId: string) : Promise<IUser | null> {
        return UserModel.findById(useId);
    }
}