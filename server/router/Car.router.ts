import express from "express"
import { addAvatar, AddCar, DeleteCar, GetACarDetails, GetAllCars, GetSedanDetails, GetSUVDetails, GetTruckDetails } from "../controller/Car.controller.ts"
import { isAuthenticated } from "../auth/token.ts"
import { upload } from "../utils/multer.ts"

const router = express.Router()

router.post("/addCar", isAuthenticated,AddCar)
router.get("/getCars", GetAllCars)
router.post("/removeCars", isAuthenticated,DeleteCar)
router.get("/singleCar" ,GetACarDetails)
router.get("/truck", GetTruckDetails)
router.get("/suv", GetSUVDetails)
router.get("/sedan", GetSedanDetails)
router.post("/add-avatar", upload.single("avatar"), addAvatar)

export default router
