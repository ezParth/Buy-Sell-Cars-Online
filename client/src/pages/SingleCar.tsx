import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSingleCar } from "../api/car.api";
import { BASE_URL } from "../api/Backend_API";

interface CarI {
  CarId: string;
  CarName: string;
  Colour: string;
  NumberOfWeels: number;
  type: string;
  Avatar: string;
  CarImages: string[];
  user: {
    username: string;
  };
}

const SingleCar = () => {
  const { CarId } = useParams();
  const [carDetails, setCarDetails] = useState<CarI | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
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

  const mainImage = selectedImage || carDetails.Avatar;
  console.log("MAIN IMAGE - ", mainImage)

  return (
    <div className="min-h-screen bg-[#f8fafc] flex justify-center items-center px-4">
      <div className="bg-white w-[520px] rounded-3xl shadow-xl border border-gray-200 p-6">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">
            {carDetails.CarName}
          </h1>
          <span className="text-sm bg-[#7C00FE]/10 text-[#7C00FE] px-3 py-1 rounded-full">
            {carDetails.type}
          </span>
        </div>

        {/* 🔥 Image Section */}
        <div className="mb-6">
          
          {/* Main Image */}
          <div className="w-full h-[240px] rounded-xl overflow-hidden border mb-3">
            {mainImage ? (
              <img
                src={`${BASE_URL}${mainImage}`}
                alt="car"
                className="w-full h-full object-cover transition duration-300"
              />
            ) : (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                No Image Available
              </div>
            )}
          </div>

          {/* 🔥 Scrollable thumbnails */}
          {(carDetails.CarImages?.length > 0 || carDetails.Avatar?.length > 0) && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              
              {/* Avatar images
              {carDetails.CarImages?.map((img, index) => (
                <img
                  key={`avatar-${index}`}
                  src={`${BASE_URL}${img}`}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 object-cover rounded-lg border cursor-pointer transition 
                    ${selectedImage === img ? "ring-2 ring-[#7C00FE]" : ""}
                  `}
                />
              ))} */}

              {/* CarImages */}
              {carDetails.CarImages?.map((img, index) => (
                <img
                  key={`car-${index}`}
                  src={`${BASE_URL}${img}`}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 object-cover rounded-lg border cursor-pointer transition 
                    ${selectedImage === img ? "ring-2 ring-[#7C00FE]" : ""}
                  `}
                />
              ))}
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