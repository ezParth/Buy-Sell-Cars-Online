import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleCar } from "../api/car.api";

interface CarI {
  CarId: string;
  CarName: string;
  Colour: string;
  NumberOfWeels: number;
  type: string;
  Avatar: string[];
  user: {
    username: string;
  };
}

const SingleCar = () => {
  const { CarId } = useParams();
  const [carDetails, setCarDetails] = useState<CarI | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (CarId) {
      const getSingleCarFunction = async () => {
        const res = await getSingleCar(CarId);
        if (res?.success) {
          setCarDetails(res.car);
        }
        setLoading(false);
      };
      getSingleCarFunction();
    } else {
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate("/");
      }
    }
  }, [CarId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#f8fafc]">
        <p className="text-gray-500">Loading car details...</p>
      </div>
    );
  }

  if (!carDetails) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#f8fafc]">
        <p className="text-red-500">Car not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex justify-center items-center px-4">
      <div className="bg-white w-[500px] rounded-3xl shadow-xl border border-gray-200 p-6">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">
            {carDetails.CarName}
          </h1>
          <span className="text-sm bg-[#7C00FE]/10 text-[#7C00FE] px-3 py-1 rounded-full">
            {carDetails.type}
          </span>
        </div>

        {/* Image */}
        <div className="mb-6">
          {carDetails.Avatar?.length > 0 ? (
            <img
              src={carDetails.Avatar[0]}
              alt="car"
              className="w-full h-[220px] object-cover rounded-xl border"
            />
          ) : (
            <div className="w-full h-[220px] bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
              No Image Available
            </div>
          )}
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 p-3 rounded-xl border">
            <p className="text-gray-400">Car ID</p>
            <p className="font-medium">{carDetails.CarId}</p>
          </div>

          <div className="bg-gray-50 p-3 rounded-xl border">
            <p className="text-gray-400">Colour</p>
            <p className="font-medium">{carDetails.Colour}</p>
          </div>

          <div className="bg-gray-50 p-3 rounded-xl border">
            <p className="text-gray-400">Wheels</p>
            <p className="font-medium">{carDetails.NumberOfWeels}</p>
          </div>

          <div className="bg-gray-50 p-3 rounded-xl border">
            <p className="text-gray-400">Owner</p>
            <p className="font-medium">{carDetails.user?.username}</p>
          </div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mt-6 w-full py-2 bg-[#7C00FE] text-white rounded-xl 
                     hover:bg-[#5f00c9] transition"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default SingleCar;