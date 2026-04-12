import express from "express"
import { AddCar, DeleteCar, GetACarDetails, GetAllCars, GetSedanDetails, GetSUVDetails, GetTruckDetails, newAddCar } from "../controller/Car.controller.ts"
import { isAuthenticated } from "../auth/token.ts"
import { uploadSecond } from "../utils/multer.ts"

const router = express.Router()

router.post("/addCar", isAuthenticated, uploadSecond.array("images", 5), AddCar)
router.get("/getCars", GetAllCars)
router.post("/removeCars", isAuthenticated,DeleteCar)
router.post("/singleCar" ,GetACarDetails)
router.get("/truck", GetTruckDetails)
router.get("/suv", GetSUVDetails)
router.get("/sedan", GetSedanDetails)

export default router
