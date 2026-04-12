import Car from "../models/Car.model.ts";
import User from "../models/User.model.ts";

export const GetAllCars = async (req: any, res: any) => {
    try {
        const Cars = await Car.find();
        return res.status(200).json({ message: "Cars fetched successfully!", success: true, count: Cars.length, cars: Cars })
    } catch (error) {
        console.log("Error during fetching car details -> ", error)
        return res.status(500).json({ message: "Error during fetching car details", success: false })
    }
}

export const newAddCar = async (req: any, res: any) => {
    try {
        console.log("Hitting new add car")
        const { CarName, Colour, type } = req.body;
        const { username } = req.user
        console.log("Username - ", username)
        console.log("Car details - ",CarName, Colour, type);
        console.log("**********************Files********************\n",req.files)



        return res.status(200).json({
            message: "Car uploaded succesfully",
            success: true,
            car: null,
        })
    } catch (error) {
        console.log("Error during addding car -> ", error)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export const AddCar = async (req: any, res: any) => {
    try {
        const { CarName, Colour, type } = req.body;
        const { username } = req.user
        console.log(CarName, Colour, type);
        // "Sedan", "SUV", "Truck"

        console.log("Username -> ", username)
        const user = await User.findOne({ username: username })
        if(!user) {
            console.log("User doesn't exist -> Add car")
            return res.status(404).json({ success: false, message: "Please login or send valid token!" })
        }

        const validTypes = ["SUV", "Sedan", "Truck"]

        if(!validTypes.includes(type)) {
            return res.status(405).json({
                message: "Please send valid Car type",
                type: type,
                success: false,
            })
        }

        const max = 999;
        const min = 100;
        const rand = Math.floor(Math.random() * (max - min + 1)) + min;

        const files = req?.files
        const fileArray: any[] = []
        files.forEach((file: any) => {
            fileArray.push("/media/carimage/" + file.filename)
        });

            let filePath = fileArray.length > 0 ? `${fileArray[0]}` : null
            // fileArray.shift()
            console.log(filePath)
            console.log(fileArray)

        const car = await Car.create({
            CarId: `${type}-${CarName}-${rand}`,
            CarName,
            Colour,
            type,
            user: user._id,
            // Avatar: filePath || null,
            ...(filePath && {Avatar: filePath}),
            ...(fileArray.length > 0 && {CarImages: fileArray})
          });

        if(car && user) {
            await User.findByIdAndUpdate(user._id, {
                $push: { carsAddedByUser: car._id },
                $inc: { numberOfCarsAddedByUser: 1 }
            })
        }
      
          return res.status(201).json({
            message: "Car Added Successfully!!!",
            success: true,
            car: car
          });
      
    } catch (error) {
        console.log("Error during addding car -> ", error)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export const DeleteCar = async (req: any, res: any) => {
    try {
        const { CarId } = req.body
        const { username } = req.user
        console.log(CarId)

        if(!CarId) {
            console.log("Please Send a Car Id")
            return res.status(402).json({
                message: "Please Provide a valid car id!!!",
                success: false,
            })
        }

        if(!username) {
            return res.status(400).json({
                success: false,
                message: "User doesn't exist, please login!"
            })
        }

        const user = await User.findOne({ username: username })
        if(!user) {
            return res.stauts(400).json({
                success: false,
                message: "User doesn't exist in database"
            })
        }

        const car = await Car.findOne({ CarId: CarId })

        if(!car) {
            console.log("Car Found -> ", car)
            return res.status(404).json({
                message: "No Car found with this Id",
                success: false,
            })
        }

        if(car?.user.toString() !== user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to delete this car"
            });
        }

        await Car.deleteOne({ _id: car._id })
        await User.findByIdAndUpdate(user._id, {
            $pull: { carsAddedByUser: car._id },
            $inc: { numberOfCarsAddedByUser: -1 }
        })

        return res.status(200).json({
            message: "Car Deleted successfully!",
            success: true,
        })
    } catch (error) {
        console.log("Error during deleting car -> ", error)
    }
}

export const GetACarDetails = async (req: any, res: any) => {
    try {
        const { CarId } = req.body;
        if(!CarId) {
            return res.status(400).json({
                message: "Please provide a car name please",
                success: false,
            })
        }

        const car = await Car.findOne({ CarId: CarId }).select("-_id -__v").populate({ path: "user", select: "username -_id"})

        if(!car) {
            console.log("Car not found!!!")
            return res.status(404).json({
                message: "Car not found!! Please provide valid Car details",
                success: false
            })
        }

        return res.status(200).json({
            message: "Car details found successfully!!",
            success: true,
            car: car
        })
    } catch (error) {
        console.log("Error duing getting details of a car  -> ", error)
        return res.status(501).json({
            message: "Server side error during car details fetching",
            success: false,
        })
    }
}

export const EditACarDetails = (req: any, res: any) => {
    try {

    } catch (error) {
        console.log("Error duing editing car details -> ", error)
    }
}

export const GetTruckDetails = async (req: any, res: any) => {
    try {
      const trucks = await Car.find({ type: "Truck" });
  
      res.status(200).json({
        message: "Truck details fetched successfully!!",
        succes: true,
        count: trucks.length,
        Trucks: trucks
      });
    } catch (error) {
      console.log("Error during getting truck details: ", error);
  
      res.status(500).json({
        message: "Internal server error",
        success: false
      });
    }
};

export const GetSedanDetails = async (req: any, res: any) => {
    try {
        const Sedan = await Car.find({ type: "Sedan" });
    
        res.status(200).json({
          message: "Sedan details fetched successfully!!",
          succes: true,
          count: Sedan.length,
          Sedan: Sedan
        });
      } catch (error) {
        console.log("Error during getting Sedan details: ", error);
    
        res.status(500).json({
          message: "Internal server error",
          success: false
        });
      }
}

export const GetSUVDetails = async (req: any, res: any) => {
    try {
        const SUV = await Car.find({ type: "SUV" });
    
        res.status(200).json({
          message: "SUV details fetched successfully!!",
          succes: true,
          count: SUV.length,
          SUV: SUV
        });
      } catch (error) {
        console.log("Error during getting SUV details: ", error);
    
        res.status(500).json({
          message: "Internal server error",
          success: false
        });
      }
}

export const BookmarkCars = async (req: any, res: any) => {
    try {
        const { username } = req.user;
        const { CarId } = req.body;
        if(!username) {
            return res.status(400).json({
                success: false,
                message: "User not found, Please login"
            });
        }

        if(!CarId) {
            return res.status(400).json({
                success: false,
                message: "Please Send Valid CarId"
            });
        }

        const car = await Car.findOne({ CarId: CarId })
        if(!car) {
            return res.status(400).json({
                success: false,
                message: "Car not found in database"
            })
        }

        const carId = car._id
        const newUser = await User.findOneAndUpdate({ username }, {
            $addToSet: { bookmarkedCars: carId },
        }, {new: true})

        if(!newUser) {
            return res.status(404).json({
                success: false,
                message: "User not found in database"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Car bookmarked successfully",
            user: newUser
        });

    } catch (error) {
        console.log("Error in backend");
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export const getBookmarkedCars = async (req: any, res: any) => {
    try {
        const { username } = req.user;

        if (!username) {
            return res.status(400).json({
                success: false,
                message: "User not found, please login!"
            });
        }

        const user = await User.findOne({ username })
            .populate({ path: "bookmarkedCars" });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Cars found successfully",
            bookmarkedCars: user.bookmarkedCars || [],
        });

    } catch (error) {
        console.log("Error in backend", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const removeBookmarkedCar = async (req: any, res: any) => {
    try {
        const { username } = req.user;
        const { CarId } = req.body;

        if (!username) {
            return res.status(400).json({
                success: false,
                message: "User not found, please login"
            });
        }

        if (!CarId) {
            return res.status(400).json({
                success: false,
                message: "Please provide CarId"
            });
        }

        const car = await Car.findOne({ CarId });
        if (!car) {
            return res.status(404).json({
                success: false,
                message: "Car not found in database"
            });
        }

        const user = await User.findOne({ username });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (!user.bookmarkedCars.includes(car._id)) {
            return res.status(400).json({
                success: false,
                message: "Car is not bookmarked"
            });
        }

        const updatedUser = await User.findOneAndUpdate(
            { username },
            {
                $pull: { bookmarkedCars: car._id }
            },
            { new: true }
        );

        return res.status(200).json({
            success: true,
            message: "Car removed from bookmarks",
            user: updatedUser
        });

    } catch (error) {
        console.log("Error in backend", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

