import { Router } from "express";
import { AuthFoodPartnerMiddleware, AuhtUserMiddlerWare } from "../middlerware/auth.middlerware.js";
import { createFood, getFoodItems, getFoodItemProfile, LikeFood, SaveFood } from "../controllers/food.controller.js";
import { upload } from "../middlerware/multer.middlerware.js";

const router = Router();



router.route("/").post(AuthFoodPartnerMiddleware, upload.single("video"), createFood);
router.route("/").get(AuhtUserMiddlerWare, getFoodItems)
router.route("/food-partner-profile/:id").get(getFoodItemProfile)
router.route("/like/:foodId").post(AuhtUserMiddlerWare, LikeFood)
router.route("/save/:foodId").post(AuhtUserMiddlerWare, SaveFood)
export default router;