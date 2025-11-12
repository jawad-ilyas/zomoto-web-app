import { User } from "../models/user.models.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {
    try {

        const { name, email, password } = req.body;
        if (name.trim() === "" || email.trim() === "" || password.trim() === "") {
            return res.status(400).json({
                message: "all fields are required"
            })
        }

        const isUserExisted = await User.findOne({ email })

        if (isUserExisted) {
            return res.status(404).json({
                message: "user is already present "
            })
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await User.create(
            {
                name,
                email,
                password: hashPassword
            }
        )

        const finallUser = await User.findById(user?._id)?.select("-password")

        const token = jwt.sign(
            {
                id: user?._id
            }, process.env.JWT_SECRET
        )

        res.cookie("token", token)
        return res.status(201).json(
            {
                message: "user is created",
                user: finallUser
            }
        )

    } catch (error) {
        console.log("error into user register controller ", error);
    }
}


const loginUser = async (req, res) => {

    // console.log(process.env.JWT_SECRET);

    const { email, password } = req?.body
    console.log("email in to login case ", email);

    const user = await User.findOne({ email }).select("+password")
    console.log("user data into login case", user);
    if (!user) {
        return res.status(404).json({ message: "user or password is not found " })
    }
    console.log("user password into ", user);
    console.log("user password into ", user?.password);

    const isPasswordConform = await bcrypt.compare(password, user?.password)
    console.log("isPasswordConform", isPasswordConform);

    if (!isPasswordConform) {
        res.status(404).json({ message: "user or password is not found " })
    }

    const token = jwt.sign(
        {
            id: user?._id
        }, process.env.JWT_SECRET
    )

    res.cookie("token", token)

    res.status(201).json({ user, message: "user is logged in" })

}


const logout = async (req, res) => {

    res.clearCookie("token")

    res.status(200).json({
        message: "USER ISLOGOUT"
    })
}
export { registerUser, loginUser, logout }