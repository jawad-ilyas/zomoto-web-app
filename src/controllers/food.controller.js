import { Food } from "../models/food.models.js";
import { uploadOnImageKit } from "../utilis/imagekit.utili.js";
import { FoodPartner } from "../models/foodpatner.models.js";
import { Like } from "../models/like.models.js";
import { Save } from "../models/save.models.js";

const createFood = async (req, res) => {
    console.log("foodPartner", req.foodPartner);
    console.log("req.body", req.body);
    // console.log("req.file", req.file);
    const { name, description } = req?.body
    if (!req.file) {
        return res.status(505).json("video are not uploaded")
    }
    const file = await uploadOnImageKit(req?.file?.path)

    console.log("path of the video ", file?.url);


    const food = await Food.create({
        name,
        description,
        video: file?.url,
        foodPartner: req.foodPartner?._id
    })



    return res.status(200).json({ message: "food item is created", food })

}

const getFoodItems = async (req, res) => {

    // console.log(req?.user);

    const foodItems = await Food.find({})
        .populate({
            path: "foodPartner", // the field to populate
            select: "name email", // choose only the fields you want
        });

    res.status(201).json({ message: "food items are fetehed", foodItems })
}

const getFoodItemProfile = async (req, res) => {

    const { id } = req.params;
    console.log('id of the profile ', id);

    const partner = await FoodPartner.findById(id)

    console.log("partner", partner);
    if (!partner) {
        console.log("user is not found ");
        return res.status(404).json({ message: "user is not found " })
    }

    const foodItems = await Food.find({ foodPartner: id })

    return res.status(200).json(
        {
            message: "food item profile ",
            foodItems,
            partner
        }
    )

}

const LikeFood = async (req, res) => {


    
    const { foodId } = req?.params;
    const user = req?.user
    console.log("user into the liked food ", user);

    const isAlreadyLiked = await Like.findOne({
        user: user?._id,
        food: foodId
    })

    if (isAlreadyLiked) {
        await Like.deleteOne({
            user: user?._id,
            food: foodId
        })
        await Food.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({ message: "food unliked successfully" })
    }


    const like = await Like.create({
        user: user?._id,
        food: foodId
    })
    await Food.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })
    return res.status(200).json({ message: "food liked successfully", like })

}

const SaveFood = async (req, res) => {


    const { foodId } = req?.params;
    const user = req?.user

    const isAlreadyLiked = await Save.findOne({
        user: user?._id,
        food: foodId
    })

    if (isAlreadyLiked) {
        await Like.deleteOne({
            user: user?._id,
            food: foodId
        })
        await Food.findByIdAndUpdate(foodId, {
            $inc: { likeCount: -1 }
        })

        return res.status(200).json({ message: "food unliked successfully" })
    }


    const Save = await Save.create({
        user: user?._id,
        food: foodId
    })
    await Food.findByIdAndUpdate(foodId, {
        $inc: { likeCount: 1 }
    })
    return res.status(200).json({ message: "food liked successfully", Save })

}
export { getFoodItemProfile, createFood, getFoodItems, LikeFood, SaveFood }