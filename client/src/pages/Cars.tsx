/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import { getCars } from "../api/car.api";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../api/Backend_API";

interface ISingleCar {
  CarId: string;
  CarName: string;
  Colour: string;
  type: string;
  Avatar: string | null;
  NumberOfWeels: number;
}

const Cars: React.FC = () => {
  const [fetchedCars, setFetchedCars] = useState<ISingleCar[]>([]);
  // const [avatar, setAvatar] = useState<string | null>(null)
  const [numberOfCars, setNumberOfCars] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  const fetchCars = async () => {
    try {
      const res = await getCars();

      if (res.success && res.cars) {
        setFetchedCars(res.cars);
        setNumberOfCars(res.count || 0);
        res.cars.forEach((singleCar: any) => {
          console.log("car - ", singleCar.Avatar)
          if (singleCar.Avatar) {
            console.log(`${BASE_URL}${singleCar.Avatar}`);
          }
        });      
      } else {
        alert(`Error Fetching Cars`);
        console.log(res);
      }
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  if (loading) {
    return <div className="text-center text-xl mt-10">Loading cars...</div>;
  }

  const handleSingleCarFunction = async (carid: string) => {
    try {
      navigate(`/secondHand/cars/${carid}`);
    } catch (error) {
      console.log("Error during handling single car - ", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-pink-100 p-8">
      {/* Heading */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-pink-600 tracking-wide">
          🚗 Cars ({numberOfCars})
        </h1>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {fetchedCars.map((singleCar) => (
          <button
            key={singleCar.CarId}
            className="relative bg-white rounded-2xl shadow-md border border-pink-100 
                 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            onClick={() => handleSingleCarFunction(singleCar.CarId)}
          >
            {/* 🔥 Image Section */}
            {singleCar.Avatar && singleCar.Avatar.length > 0 ? (
              <div className="h-40 w-full overflow-hidden">
                <img
                  src={`${BASE_URL}${singleCar.Avatar}`} // 👈 adjust backend URL
                  alt="car"
                  className="w-full h-full object-cover hover:scale-110 transition duration-300"
                />
              </div>
            ) : (
              <div className="h-40 w-full bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                No Image
              </div>
            )}

            {/* Content */}
            <div className="p-6">
              {/* Top badge */}
              <span className="absolute top-4 right-4 text-xs bg-pink-100 text-pink-600 px-3 py-1 rounded-full font-medium">
                {singleCar.type}
              </span>

              {/* Title */}
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">
                {singleCar.CarName}
              </h2>

              {/* Details */}
              <div className="space-y-2 text-gray-600 text-sm">
                <p>
                  <span className="font-medium text-gray-800">Colour:</span>{" "}
                  {singleCar.Colour}
                </p>

                <p>
                  <span className="font-medium text-gray-800">Wheels:</span>{" "}
                  {singleCar.NumberOfWeels}
                </p>
              </div>

              {/* Divider */}
              <div className="my-4 border-t border-pink-100" />

              {/* Footer */}
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">
                  ID: {singleCar.CarId}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Empty State */}
      {fetchedCars.length === 0 && (
        <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
          <div className="text-6xl mb-4">🚗</div>
          <p className="text-lg">No cars available</p>
        </div>
      )}
    </div>
  );
};

export default Cars;
