import { Router } from "express";
import { loginFoodPatner, logoutFoodPatner, registerFoodPatner } from "../controllers/foodpatner.controller.js";


const router = Router();


router.route("/registerfoodpatner").post(registerFoodPatner)
router.route("/loginfoodpatner").post(loginFoodPatner)
router.route("/logoutfoodpatner").get(logoutFoodPatner)

export default router;