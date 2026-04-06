import express from "express"
import userRouter from "./router/User.router.ts"
import carRouter from "./router/Car.router.ts"
import mongoose from "mongoose"
import cors from "cors"
import path from "path"

const app = express()
const port = 3000

const corsOpts = {
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    credentials: true,
    methods: ['GET', 'POST', 'HEAD', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'credentials'],
};

app.use(cors(corsOpts))
app.use(express.json())
app.use("/media", express.static(path.join(__dirname, "media")))

mongoose.connect('mongodb://127.0.0.1:27017/Car-App')
.then(() => console.log("Database Connected Successfully!"))
.catch((error) => console.log("Error in Connecting Database: ", error))

app.use("/user", userRouter)
app.use("/car", carRouter)

app.listen(port, (error) => {
    if(error) {
        console.log("Error during running express server: ", error)
    } else {
        console.log("Server bounded on port 3000")
    }
})
