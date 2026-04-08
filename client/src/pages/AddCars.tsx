import { useState } from "react";
import { addCar } from "../api/car.api";
import { useNavigate } from "react-router-dom";

const AddCars = () => {
  const [carName, setCarName] = useState("");
  const [colour, setColour] = useState("");
  const [type, setType] = useState("");
  const [numberOfWheels, setNumberOfWheels] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token")
    if(!token) {
      alert("Please login before adding any cars")
      navigate("/login")
      return
    }
    if (!carName || !colour || !type) {
      alert("Please fill all the values correctly");
      return; // ✅ FIX
    }

    setLoading(true);

    const res = await addCar(carName, colour, type, token);

    setLoading(false);

    if (res.success) {
    //   alert("Car added successfully!");
    //   setCarName("");
    //   setColour("");
    //   setType("");
    //   setNumberOfWheels("");
      navigate("/")
    } else {
      alert(`Error adding car`);
      console.log(res);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-pink-100 p-6">
      
      <form
        onSubmit={onSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-5"
      >
        <h2 className="text-2xl font-bold text-pink-600 text-center">
          🚗 Add New Car
        </h2>

        {/* Car Name */}
        <input
          type="text"
          placeholder="Car Name"
          value={carName}
          onChange={(e) => setCarName(e.target.value)}
          className="w-full p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        {/* Colour */}
        <input
          type="text"
          placeholder="Colour"
          value={colour}
          onChange={(e) => setColour(e.target.value)}
          className="w-full p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        />

        {/* Type */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-full p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          <option value="">Select Car Type</option>
          <option value="SUV">SUV</option>
          <option value="Sedan">Sedan</option>
          <option value="Truck">Truck</option>
        </select>

        {/* Wheels */}
        <select
          value={numberOfWheels}
          onChange={(e) => setNumberOfWheels(Number(e.target.value))}
          className="w-full p-3 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          <option value="">Select Wheels</option>
          {[3,4,5,6,7,8,9,10,11,12,13,14,15,16].map((num) => (
            <option key={num} value={num}>{num}</option>
          ))}
        </select>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold 
                     hover:bg-pink-600 active:scale-95 transition disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Car"}
        </button>
      </form>
    </div>
  );
};

export default AddCars;