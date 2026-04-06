import mongoose, { Schema } from "mongoose"

const userSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    avatar: { type: String, required: false },
    contact: { type: Number, required: false },
    carsAddedByUser: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    numberOfCarsAddedByUser: { type: Number, required: false, default: 0 },
    bookmarkedCars: [{ type: mongoose.Schema.Types.ObjectId, ref: "Car" }],
    // numberOfBookMarkedCars: { type: Number, default: 0, required: false },
}, { timestamps: true })

const User = mongoose.model('User', userSchema)
export default User
