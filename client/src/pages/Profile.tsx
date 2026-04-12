import { useEffect, useState } from "react"
import { getUserDetails, logout, uploadImage } from "../api/user.api"
import { useNavigate } from "react-router-dom"
import { BASE_URL } from "../api/Backend_API"
import { deleteCar } from "../api/car.api";

interface Car {
    CarId: string;
    CarName: string;
}

const token = localStorage.getItem("token")

const Profile = () => {
    const navigate = useNavigate()

    const [file, setFile] = useState<File | null>(null)
    const [username, setUsername] = useState("")
    const [avatar, setAvatar] = useState("")
    const [contact, setContact] = useState("Contact Not Available")
    const [carsAddedByUser, setCarsAddedByUser] = useState<Car[]>([])
    const [numberOfCarsAddedByUser, setNumberOfCarsAddedByUser] = useState(0)
    const [loading, setLoading] = useState(false)

    const setAvatarFunction = (av: string) => {
        setAvatar(BASE_URL + av)
    }

    const logoutFunction = async () => {
        try {
            const token = localStorage.getItem("token")
    
            if (!token) {
                alert("You are not logged in!")
                return
            }
    
            const res = await logout(token)
    
            if (res?.success) {
                localStorage.removeItem("token") 
                localStorage.removeItem("username")
                navigate("/login")
            } else {
                alert("Logout failed")
            }
    
        } catch (error) {
            console.log("Logout error:", error)
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            if (!token) {
                navigate("/login")
                return
            }

            let res = await getUserDetails(token)
            console.log("res - ",res)

            if (res?.success) {
                if(res?.user) {
                    res = res.user
                    setUsername(res.username)
                    if (res.avatar) setAvatarFunction(res.avatar)
                        setContact(res.contact)
                    setCarsAddedByUser(res.carsAddedByUser)
                    setNumberOfCarsAddedByUser(res.numberOfCarsAddedByUser)
                }
            }
        }

        fetchData()
    }, [navigate])

    const handleSingleCarFunction = async (carid: string) => {
        try {
            navigate(`secondHand/cars/${carid}`)
        } catch (error) {
            console.log("Error during handling single car - ", error)
        }
    }

    const uploadImageToBackend = async () => {
        try {
            if (!file) {
                alert("Please select a file")
                return
            }

            const token = localStorage.getItem("token")
            if (!token) {
                navigate("/login")
                return
            }

            setLoading(true)

            const res = await uploadImage(file, token)

            if (res?.success) {
                setAvatarFunction(res.avatar) // ✅ fixed
                setFile(null)
            }

        } catch (error) {
            console.log("Error in Uploading image - ", error)
        } finally {
            setLoading(false)
        }
    }

    const deleteCarFunction = async (carId: string) => { 
      try {
        const token = localStorage.getItem("token")
        const res = await deleteCar(carId, token as string)
        if(res?.success) {
          // alert("Car deleted successfully")
          setCarsAddedByUser(prev => prev.filter(car => car.CarId != carId))
          setNumberOfCarsAddedByUser((prev) => {
            return prev - 1;
          });
        } else {
          alert("Unable to delete car")
        }
      } catch (error) {
        console.log("Error during deleting car - ", error)
      }
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-[#f8fafc] text-gray-800 px-4">
          
          <div className="bg-white p-8 rounded-3xl w-[420px] shadow-xl border border-gray-200">
            
            {/* Avatar Section */}
            <div className="text-center mb-8">
              {avatar ? (
                <img
                  src={avatar}
                  alt="avatar"
                  className="w-[110px] h-[110px] rounded-full object-cover mx-auto mb-4 
                             border-4 border-[#7C00FE]/20 shadow-md"
                />
              ) : (
                <div className="w-[110px] h-[110px] rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-4 text-gray-500 text-sm">
                  No Image
                </div>
              )}
      
              {/* File Input */}
              <label className="cursor-pointer inline-block">
                <span className="text-sm font-medium text-[#7C00FE] hover:underline">
                  Change Avatar
                </span>
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </label>
      
              {/* Upload Button */}
              <button
                onClick={uploadImageToBackend}
                disabled={loading}
                className="mt-4 w-full px-4 py-2 bg-[#7C00FE] text-white rounded-xl 
                           hover:bg-[#5f00c9] transition shadow-md disabled:opacity-50"
              >
                {loading ? "Uploading..." : "Upload Image"}
              </button>
            </div>
      
            {/* Divider */}
            <div className="border-t border-gray-200 my-6"></div>
      
            {/* Profile Info */}
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold">{username}</h2>
              <p className="text-gray-500 text-sm mt-1">{contact}</p>
      
              <div className="mt-3 inline-block bg-[#7C00FE]/10 text-[#7C00FE] px-4 py-1 rounded-full text-sm font-medium">
                Cars Added: {numberOfCarsAddedByUser}
              </div>
            </div>
      
            {/* Divider */}
            <div className="border-t border-gray-200 my-6"></div>
      
            {/* Car List */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Your Cars</h3>
      
              {carsAddedByUser.length > 0 ? (
                <div>      
                <div className="space-y-3 max-h-[200px] overflow-y-auto pr-1">
                  {carsAddedByUser.map((car, index) => (
                    <div>

                    <div
                    key={index}
                    className="bg-gray-50 p-3 rounded-xl border border-gray-200 
                    hover:border-[#7C00FE] hover:shadow-sm transition cursor-pointer"
                    onClick={() => handleSingleCarFunction(car.CarId)}
                    >
                      {car.CarName}
                    </div>
                                    <button onClick={() => deleteCarFunction(car.CarId)} className="space-y-3 bg-red-400 text-white">
                                    Delete
                                  </button>
                      </div>
                  ))}
                </div>

                </div>
              ) : (
                <p className="text-gray-400 text-sm">No cars added</p>
              )}
            </div>
      
            {/* Logout Button */}
            <button
              onClick={logoutFunction}
              className="mt-8 w-full py-2 rounded-xl border border-red-300 text-red-500 
                         hover:bg-red-50 transition font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      );
}

export default Profile