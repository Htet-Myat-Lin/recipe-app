import { Schema, Document, model, Model } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    confirmPassword?: string;
    isEmailVerified?: boolean;
    role?: "admin" | "user";
    readonly createdAt: Date;
    readonly updatedAt: Date;
}

interface IUserModelType extends Model<IUser>{
    comparePassword(inputPassword: string, hashedPassword: string) : Promise<Boolean>
}

const UserSchema = new Schema<IUser, IUserModelType>(
    {
        username: String,
        email: String,
        password: String,
        confirmPassword: String,
        isEmailVerified: Boolean,
        role: {
            type: String,
            enum: ["admin", "user"],
            default: "user",
        },
    },
    { timestamps: true }
);

UserSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 12);
    this.confirmPassword = undefined;
});

UserSchema.statics.comparePassword = async function (inputPassword: string, hashedPassword: string): Promise<Boolean> {
    return await bcrypt.compare(inputPassword, hashedPassword);
}

export const UserModel = model<IUser, IUserModelType>("User", UserSchema);
