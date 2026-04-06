import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { useContext } from "react";

const Navbar = () => {
  const {username} = useContext(UserContext)
  console.log(username)
  const navigate = useNavigate()
  const handleLoginRoute = () => {
    if(username == null) {
      navigate("/login");
    }
  };
  return (
    <nav className="bg-[#FFC0CB] shadow-md px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold text-white tracking-wide">
        CarApp 🚗
      </h1>

      {/* Links */}
      <div className="flex gap-6 text-white font-medium">
        <Link to="/" className="hover:text-[#FF69B4] transition">
          Home
        </Link>
        <Link to="/cars" className="hover:text-[#FF69B4] transition">
          Cars
        </Link>
        <Link to="/addCars" className="hover:text-[#FF69B4] transition">
          Add Car
        </Link>
      </div>

      {/* Button */}
      <button className="bg-white text-[#FF69B4] px-4 py-2 rounded-xl font-semibold hover:bg-[#FF69B4] hover:text-white transition" onClick={handleLoginRoute}>
        {username == null ? "Login" : username}
      </button>
    </nav>
  );
};

export default Navbar;