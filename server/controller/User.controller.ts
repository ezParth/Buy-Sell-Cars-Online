import mongoose from "mongoose";
import User from "../models/User.model.ts"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const secretKey = "HelloWorld"

export const login = async (req: any, res: any) => {
    try {
        console.log("Req.body -> ", req.body)
        const { username, password } = await req.body;
        console.log("username, password -> ", username, password)

        const user = await User.findOne({ username: username })

        if(!user) {
            return res.status(404).json({ message: "User not found, please singup", success: false })
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password)

        if(!isPasswordCorrect) {
            return res.status(401).json({ message: "Incorrect Password", success: false })
        }

        const token = jwt.sign({ username: username }, secretKey)

        return res.status(200).json({ message: `User (${username}) logged In`, success: true, username: username, token: token })
    } catch (error) {
        console.log("Error during login -> ", error)
    }
}

export const signup = async (req: any, res: any) => {
    try {
        console.log(req.body)
        const { username, password } = req.body;

        if(!username) {
            return res.status(401).json({ message: "Please provide username", success: false })
        }

        if(!password) {
            return res.status(401).json({ message: "Please provide password", success: false })
        }

        const newUser = await User.exists({ username: username })

        if(newUser) {
            console.log("New User -> ", newUser)
            return res.status(401).json({ message: "User already exists, please login or change the username", success: false })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        console.log("Hashed Passeword -> ", hashedPassword)

        await User.create({
            username: username, 
            password: hashedPassword
        }).then(() => {
            const token = jwt.sign({ username: username }, secretKey)
            return res.status(200).json({ message: "User signed up successfully", username: username, success: true, token: token })
        }).catch((error) => {
            console.log("Error in creating User -> ", error)
            return res.status(404).json({ message: "Unable to create User :(", success: false })
        })

    } catch (error) {
        console.log("Error during signup -> ", error)
    }
}

export const logout = (req: any, res: any) => {
    try {
        return res.status(200).json({ message: "Logged out Successfully", token: "" })
    } catch (error) {
        console.error("ERROR (logout):", error);
        return res.status(500).json({
          success: false,
          message: "Internal server error",
        });
    }
}
