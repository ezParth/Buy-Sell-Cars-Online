import { Link, useNavigate } from "react-router-dom";
// import { UserContext } from "../context/UserContext";
import { useContext, useEffect, useState } from "react";
import { getUserAvatar } from "../api/user.api";
import { UserContext } from "../context/UserContext";

interface responseI {
  success: boolean;
  message: string;
  avatar: string;
}

const token = localStorage.getItem("token");
const Navbar = () => {
  const { username, setUsername } = useContext(UserContext);
  if (!username) {
      const localUsername = localStorage.getItem("username");
      if (localUsername) {
          setUsername(localUsername);
        }
      }
      const [avatar, setAvatar] = useState<string | null>(null);
      console.log(username);
      const navigate = useNavigate();
      const handleLoginRoute = () => {
        if (username == null) {
          navigate("/login");
        }
      };
      
      useEffect(() => {
        const getUserAvatarFunction = async () => {
      if (token) {
        const res: responseI = await getUserAvatar(token);
        if (res?.success) {
          setAvatar('http://localhost:3000'+res.avatar);
        }
      } else {
        setAvatar(null);
      }
    };

    const setUsernameFunction = async () => {
      const user = localStorage.getItem("username")
      if(user) {
        setUsername(user)
      }
    }

    getUserAvatarFunction();
    setUsernameFunction();
  }, []);

  return (
    <nav className="bg-[#020617]/80 backdrop-blur-lg border-b border-white/10 px-8 py-3 flex justify-between items-center sticky top-0 z-50">
      
      {/* Logo */}
      <h1 className="text-2xl font-semibold text-white tracking-wide">
        CarApp <span className="text-[#7C00FE]">●</span>
      </h1>
  
      {/* Links */}
      <div className="flex gap-8 text-sm font-medium text-gray-300">
        <Link to="/" className="hover:text-white transition duration-200">
          Home
        </Link>
        <Link to="secondHand/cars" className="hover:text-white transition duration-200">
          Cars
        </Link>
        <Link to="secondHand/addCars" className="hover:text-white transition duration-200">
          Add Car
        </Link>
        <Link to="/profile" className="hover:text-white transition duration-200">
          Profile
        </Link>
      </div>
  
      {/* Right Section */}
      <div className="flex items-center gap-4">
        
        {/* Avatar */}
        {avatar ? (
          <img
            src={avatar}
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover border border-white/20 hover:scale-105 transition"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-xs text-gray-400 border border-white/10">
            N/A
          </div>
        )}
  
        {/* Button */}
        <button
          className="bg-[#7C00FE] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#5f00c9] transition duration-200 shadow-md"
          onClick={handleLoginRoute}
        >
          {username == null ? "Login" : username}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
