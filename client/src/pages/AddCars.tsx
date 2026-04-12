import { useState } from "react";
import { addCar } from "../api/car.api";
import { useNavigate } from "react-router-dom";

const AddCars = () => {
  const [carName, setCarName] = useState("");
  const [colour, setColour] = useState("");
  const [type, setType] = useState("");
  const [numberOfWheels, setNumberOfWheels] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [files, setFiles] = useState<File[]>([]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formdata = new FormData();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login before adding any cars");
      navigate("/login");
      return;
    }
    if (!carName || !colour || !type || !files) {
      alert("Please fill all the values correctly");
      return; // ✅ FIX
    }

    setLoading(true);

    formdata.append("CarName", carName);
    formdata.append("Colour", colour);
    formdata.append("type", type);
    files.forEach((file) => {
      formdata.append("images", file);
    });

    console.log("Files - ", files);

    const res = await addCar(formdata, token);

    setLoading(false);

    if (res.success) {
      //   alert("Car added successfully!");
      //   setCarName("");
      //   setColour("");
      //   setType("");
      //   setNumberOfWheels("");
      navigate("secondHand/cars");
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

        <div className="max-h-[200px] overflow-y-auto border rounded-lg p-2 flex flex-wrap gap-2">
          {files.length > 0 ? (
            files.map((file, index) => (
              <div key={index} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  className="w-20 h-20 object-cover rounded-lg border"
                />

                {/* Remove button */}
                <button
                  type="button"
                  onClick={() =>
                    setFiles((prev) => prev.filter((_, i) => i !== index))
                  }
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
                >
                  ✕
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">No images selected</p>
          )}
        </div>

        <input
          type="file"
          multiple
          // onChange={(e) => setFiles(Array.from(e.target.files || []))}
          onChange={(e) => {
            const newFiles = Array.from(e.target.files || []);
            setFiles((prev) => [...prev, ...newFiles]);
          }}
        />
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
          {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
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
