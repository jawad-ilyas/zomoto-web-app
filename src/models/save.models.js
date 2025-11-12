import mongoose from "mongoose";



const saveSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Food"
    }


}, { timestamps: true })


export const Save = mongoose.model("Save", saveSchema)