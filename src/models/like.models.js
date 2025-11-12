import mongoose from "mongoose";



const LikeSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Food"
    }


}, { timestamps: true })


export const Like = mongoose.model("Like", LikeSchema)