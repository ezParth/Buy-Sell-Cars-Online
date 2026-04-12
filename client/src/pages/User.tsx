import type React from "react"
import { useContext, useState } from "react"
import { login, signup } from "../api/user.api"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../context/UserContext"

const Login: React.FC = () => {
  const [isLogging, setIsLogging] = useState(true)
  const [inputUsername, setinputUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const { setUsername } = useContext(UserContext)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    setLoading(true)

    try {
      if (isLogging) {
        // 👉 Replace with your login API
        console.log("Login:", { inputUsername, password })
        const res = await login(inputUsername, password)
        if(res.success && res.username) {
            setUsername(res?.username)
            navigate("secondHand/cars")
        } else {
            alert(`Cannot login - ${res.message}`)
        }
      } else {
        // 👉 Replace with your signup API
        console.log("Register:", { inputUsername, password })
        const res = await signup(inputUsername, password)
        if(res.success && res.username) {
            setUsername(res?.username)
            navigate("secondHand/cars")
        } else {
            alert(`Cannot signup - ${res.message}`)
        }
      }
    } catch (err) {
      console.log("Error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50">

      <form
        onSubmit={handleSubmit}
        className="p-6 bg-white shadow-xl rounded-xl w-80"
      >
        <h2 className="text-2xl font-bold mb-4 text-center text-pink-500">
          {isLogging ? "Login" : "Register"}
        </h2>

        {/* inputUsername */}
        <input
          type="text"
          placeholder="inputUsername"
          className="border p-2 mb-3 w-full rounded"
          value={inputUsername}
          onChange={(e) => setinputUsername(e.target.value)}
          required
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="border p-2 mb-4 w-full rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="bg-pink-500 text-white w-full py-2 rounded-lg font-semibold hover:bg-pink-600 transition disabled:opacity-50"
        >
          {loading
            ? "Processing..."
            : isLogging
            ? "Login"
            : "Register"}
        </button>
      </form>

      {/* Toggle */}
      <button
        onClick={() => setIsLogging(!isLogging)}
        className="mt-4 text-pink-500 underline"
      >
        {isLogging ? "Create an account" : "Already have an account?"}
      </button>

    </div>
  )
}

export default Login