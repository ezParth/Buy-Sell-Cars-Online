/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";
import {
  addCarAPI,
  getAllCars,
  getSedanAPI,
  getTruckAPI,
  getSuvAPI,
  getSingleCarAPI,
  deleteCarAPI
} from "./Backend_API";

interface CarResponse {
  success?: boolean;
  message?: string;
  car?: any;
  cars?: any[];
  count?: number;
}

//////////////////////////////////////////////////////
// 🚗 Add Car
//////////////////////////////////////////////////////
// export const addCar = async (CarName: string, Colour: string, type: string, token: string): Promise<CarResponse> => {
export const addCar = async (formData: FormData, token: string): Promise<CarResponse> => {
  try {
    const res = await axios.post(addCarAPI, formData , {
      headers: {
        Authorization: `Bearer ${token}`,
        // "Content-Type": "application/json",
      },
      withCredentials: true
    });

    return res.data;

  } catch (error) {
    console.log("Error during adding car");
    return { success: false, message: `Unexpected error - ${error}` };
  }
};

//////////////////////////////////////////////////////
// 🚗 Get All Cars
//////////////////////////////////////////////////////
export const getCars = async (): Promise<CarResponse> => {
  try {
    const res = await axios.get(getAllCars, {
      withCredentials: true
    });

    return res.data;

  } catch (error) {
    console.log("Error fetching cars");
    return { success: false, message: `Unexpected error - ${error}` };
  }
};

//////////////////////////////////////////////////////
// 🚛 Get Trucks
//////////////////////////////////////////////////////
export const getTrucks = async (): Promise<CarResponse> => {
  try {
    const res = await axios.get(getTruckAPI, {
      withCredentials: true
    });

    return res.data;

  } catch (error) {
    console.log("Error fetching trucks");
    return { success: false, message: `Unexpected error - ${error}` };
  }
};

//////////////////////////////////////////////////////
// 🚗 Get Sedans
//////////////////////////////////////////////////////
export const getSedans = async (): Promise<CarResponse> => {
  try {
    const res = await axios.get(getSedanAPI, {
      withCredentials: true
    });

    return res.data;

  } catch (error) {
    console.log("Error fetching sedans");
    return { success: false, message: `Unexpected error - ${error}` };
  }
};

//////////////////////////////////////////////////////
// 🚙 Get SUVs
//////////////////////////////////////////////////////
export const getSUVs = async (): Promise<CarResponse> => {
  try {
    const res = await axios.get(getSuvAPI, {
      withCredentials: true
    });

    return res.data;

  } catch (error) {
    console.log("Error fetching SUVs");
    return { success: false, message: `Unexpected error - ${error}` };
  }
};

//////////////////////////////////////////////////////
// 🔍 Get Single Car
//////////////////////////////////////////////////////
export const getSingleCar = async (CarId: string): Promise<CarResponse> => {
  try {
    const res = await axios.post(getSingleCarAPI, { CarId }, {
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true
    });

    return res.data;

  } catch (error) {
    console.log("Error fetching single car");
    return { success: false, message: `Unexpected error - ${error}` };
  }
};

//////////////////////////////////////////////////////
// ❌ Delete Car
//////////////////////////////////////////////////////
export const deleteCar = async (CarId: string, token: string): Promise<CarResponse> => {
  try {
    const res = await axios.post(deleteCarAPI, { CarId }, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      withCredentials: true
    });

    return res.data;

  } catch (error) {
    console.log("Error deleting car");
    return { success: false, message: `Unexpected error - ${error}` };
  }
};