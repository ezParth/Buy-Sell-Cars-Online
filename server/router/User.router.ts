import express from "express"
import { login, signup } from "../controller/User.controller.ts"

const router = express.Router()

router.post("/login", login)
router.post("/signup", signup)

export default router
