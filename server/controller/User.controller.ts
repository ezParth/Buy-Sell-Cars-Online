import mongoose from "mongoose";
import User from "../models/User.model.ts"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const secretKey = "HelloWorld"

export const login = async (req: any, res: any) => {
    try {
        // console.log("Req.body -> ", req.body)
        const { username, password } = await req.body;
        // console.log("username, password -> ", username, password)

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
        // console.log(req.body)
        const { username, password } = req.body;

        if(!username) {
            return res.status(401).json({ message: "Please provide username", success: false })
        }

        if(!password) {
            return res.status(401).json({ message: "Please provide password", success: false })
        }

        const newUser = await User.exists({ username: username })

        if(newUser) {
            // console.log("New User -> ", newUser)
            return res.status(401).json({ message: "User already exists, please login or change the username", success: false })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        // console.log("Hashed Passeword -> ", hashedPassword)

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
        console.log("LOGGED OUT")
        return res.status(200).json({ message: "Logged out Successfully", token: "", success: true })
    } catch (error) {
        console.error("ERROR (logout):", error);
        return res.status(500).json({
          success: false,
          message: "Internal server error",
        });
    }
}

export const getUserDetails  = async (req: any, res: any) => {
    try {
        const { username } = req.user
        if(!username) {
            return res.status(401).json({ message: "Please provide username", success: false })
        }

        const user = await User.findOne({ username }).populate({path: "carsAddedByUser", select: "-_id -__v -createdAt -updatedAt"})
        if(!user) {
            return res.static(400).json({ success: false, message: "User not found in database" })
        }

        // console.log("User from (getUserDetails) function =>", user)

        return res.status(200).json({
            success: true,
            message: "User fetched out succesfully",
            user: user
        })

    } catch (error) {
        console.error("ERROR (getUserDetails):", error);
        return res.status(500).json({
          success: false,
          message: "Internal server error",
        });
    }
}

export const addAvatar = async (req: any, res: any) => {
    try {
        const username = req.user.username
        if(!username) {
            return res.status(400).json({
                success: false,
                message: "User not found, please login"
            })
        }

        // console.log("req.file - ", req.file)

        if(!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        const filePath = `/media/userimage/${req.file.filename}`

        const user = await User.findOneAndUpdate({ username }, { avatar: filePath }, { new: true })
        // console.log("user - ", user)

        return res.status(200).json({
            success: true,
            message: "Avatar uploaded successfully",
            avatar: filePath,
            user
        });

    } catch (error) {
        console.log("Error in BACKEND - ", error)
        return res.status(500).json({
            success: false,
            message: "Error in Backend"
        })
    }
}


export const getUserAvatar = async (req: any, res: any) => {
    try {
        const username = req.user.username
        const user = await User.findOne({ username })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        res.status(200).json({
            success: true,
            avatar: user.avatar
        })

    } catch (error) {
        console.error("Error (getUserAvatar): ", error)
        return res.status(500).json({
            success: false,
            message: "Internal server error",
          });
    }
}
