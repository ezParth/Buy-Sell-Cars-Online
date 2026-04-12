import mongoose from "mongoose";

const carSchema =  new mongoose.Schema({
    CarId: { type: String, required: true },
    CarName: { type: String, required: true },
    Colour: { type: String, required: true },
    type: { type: String, enum: ["Sedan", "SUV", "Truck"], required: true },
    NumberOfWeels: { type: Number, default: 4, required: false },
    Avatar: { type: String, required: false },
    CarImages: [{ type: String, required: false }],
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
})

const Car = mongoose.model('Car', carSchema)

export default Car
