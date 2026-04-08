import express from "express"
import { login, signup, addAvatar, logout, getUserAvatar, getUserDetails } from "../controller/User.controller.ts"
import { upload } from "../utils/multer.ts"
import { isAuthenticated } from "../auth/token.ts"

const router = express.Router()

router.post("/login", login)
router.post("/signup", signup)
router.get("/logout", logout)
router.get("/details", isAuthenticated,getUserDetails)
router.post("/add-avatar", isAuthenticated, upload.single("avatar"), addAvatar)
router.get("/get-avatar", isAuthenticated, getUserAvatar)


export default router
