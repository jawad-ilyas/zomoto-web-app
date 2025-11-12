import mongoose from "mongoose";

const FoodPartnerSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    password: {
        type: String,
        select : false
    },
})

export const FoodPartner = mongoose.model("FoodPartner" , FoodPartnerSchema)