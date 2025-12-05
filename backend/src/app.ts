import express, {NextFunction, Response, Request} from "express";
import cors from "cors";
import cookieParser from "cookie-parser"

import authRouter from "./routes/auth-route";
import recipeRouter from "./routes/recipe-route";
import userRouter from "./routes/user-route";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://localhost:5000",
    credentials: true
}));
app.use(cookieParser());
app.use("/uploads", express.static("src/uploads"));

// routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/recipes', recipeRouter)
app.use('/api/v1/users', userRouter)

app.use((err: Error, req: Request, res:Response, next: NextFunction) => {
    console.log(err);
    res.status(500).json({ success: false, message: err.message });
})

export default app;
