import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { FoodPartner } from "../models/foodpatner.models.js";
import { log } from "console";
const registerFoodPatner = async (req, res) => {
    console.log("req.body" , req.body);
  try {
    const { name, email, password } = req.body;
    console.log("name" , name);
    if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingFoodPartner = await FoodPartner.findOne({ email });

    if (existingFoodPartner) {
      return res.status(404).json({
        message: "Food partner is already registered",
      });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const newFoodPartner = await FoodPartner.create({
      name,
      email,
      password: hashedPassword,
    });

    const foodPartnerWithoutPassword = await FoodPartner.findById(
      newFoodPartner?._id
    ).select("-password");

    const token = jwt.sign(
      {
        id: newFoodPartner?._id,
      },
      process.env.JWT_SECRET
    );

    res.cookie("token", token);

    return res.status(201).json({
      message: "Food partner is registered successfully",
      foodPartner: foodPartnerWithoutPassword,
    });
  } catch (error) {
    console.log("Error in registerFoodPatner controller:", error);
  }
};

const loginFoodPatner = async (req, res) => {
  const { email, password } = req.body;
  console.log("email of login foo patern is this " , email)
  console.log("email of login foo password is this " , password)
  const foodPartner = await FoodPartner.findOne({ email }).select("+password")
  console.log("Food partner data in login:", foodPartner);

  if (!foodPartner) {
    return res
      .status(404)
      .json({ message: "Food partner email or password not found" });
  }

  const isPasswordValid = await bcryptjs.compare(
    password,
    foodPartner?.password
  );

  if (!isPasswordValid) {
    return res
      .status(404)
      .json({ message: "Food partner email or password not found" });
  }

  const token = jwt.sign(
    {
      id: foodPartner?._id,
    },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  return res.status(201).json({
    foodPartner,
    message: "Food partner logged in successfully",
  });
};

const logoutFoodPatner = (req, res) => {
  res.clearCookie("token");

  res.status(200).json({
    message: "Food partner is logged out",
  });
};

export { registerFoodPatner, loginFoodPatner, logoutFoodPatner };
