import express from "express"
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();
app.use(express.json())
app.use(express.urlencoded())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true

}))

import AuthRouter from "./routes/user.route.js"
import FoodPatnerRouter from "./routes/foodpatner.route.js"
import Food from "./routes/food.route.js"
app.use("/api/v1/auth", AuthRouter)
app.use("/api/v1/foodpatner", FoodPatnerRouter)
app.use("/api/v1/food", Food)
export { app }