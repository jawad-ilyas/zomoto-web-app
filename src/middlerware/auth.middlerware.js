import jwt from "jsonwebtoken";
import { FoodPartner } from "../models/foodpatner.models.js";
import { Food } from "../models/food.models.js";
import { User } from "../models/user.models.js";

const AuthFoodPartnerMiddleware = async (req, res, next) => {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(400).json({ message: "Please login first" });
  }

  try {
    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
    const foodPartner = await FoodPartner.findById(verifyToken?.id);

    if (!foodPartner) {
      return res.status(404).json({ message: "Food partner not found" });
    }

    req.foodPartner = foodPartner;
    next();
  } catch (error) {
    res
      .status(400)
      .json({ message: "You are not authorized to perform this action" });
  }
};

const AuhtUserMiddlerWare = async (req, res, next) => {

  try {

    const token = req.cookies?.token
    
    if (!token) {
      return res.status(404).json({ message: "please login first on cookie auth user middlerware" })
    }

    const verifyToken = jwt.verify(token, process.env.JWT_SECRET);
    if (!verifyToken) {
      return res.status(404).json({ message: "please login first" })

    }
    const user = await User?.findById(verifyToken?._id)

    req.user = user

    next();
  } catch (error) {
    return res
    .status(400)
    .json({ message: "You are not authorized to perform this action" });
  }

}
export { AuthFoodPartnerMiddleware, AuhtUserMiddlerWare };
