import express from "express"
import { AddCar, DeleteCar, GetACarDetails, GetAllCars, GetSedanDetails, GetSUVDetails, GetTruckDetails } from "../controller/Car.controller.ts"
import { isAuthenticated } from "../auth/token.ts"
import { upload } from "../utils/multer.ts"

const router = express.Router()

router.post("/addCar", isAuthenticated,AddCar)
router.get("/getCars", GetAllCars)
router.post("/removeCars", isAuthenticated,DeleteCar)
router.post("/singleCar" ,GetACarDetails)
router.get("/truck", GetTruckDetails)
router.get("/suv", GetSUVDetails)
router.get("/sedan", GetSedanDetails)

export default router
